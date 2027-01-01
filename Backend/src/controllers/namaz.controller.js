import { getOrConnectDB } from '../config/db.js';

const COLLECTION = 'namaz_logs';
const WAQTS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
const VALID_STATUSES = ['unlogged', 'jamaat', 'alone', 'qaza'];

function normalizeDayPrayers(raw = {}) {
  const result = {};
  for (const w of WAQTS) {
    const item = raw[w] || {};
    const status = VALID_STATUSES.includes(item.status) ? item.status : 'unlogged';
    result[w] = {
      status,
      qazaMadeUp: status === 'qaza' ? Boolean(item.qazaMadeUp) : false,
      qazaDetails:
        status === 'qaza' && item.qazaDetails
          ? {
              date: String(item.qazaDetails.date || ''),
              time: String(item.qazaDetails.time || ''),
              note: String(item.qazaDetails.note || ''),
            }
          : { date: '', time: '', note: '' },
      note: String(item.note || ''),
    };
  }
  return result;
}

// GET all logs + yearly statistics + pending Qaza queue
export async function getNamazLogs(req, res) {
  try {
    const year = String(req.query.year || new Date().getFullYear());
    const db = await getOrConnectDB();
    const logs = await db.collection(COLLECTION).find({}).sort({ date: -1 }).toArray();

    const yearlyStats = {
      year,
      jamaat: 0,
      alone: 0,
      onTime: 0,
      qaza: 0,
      qazaMadeUp: 0,
      qazaPending: 0,
      quranMinutes: 0,
      hadithTotal: 0,
      hadithGoalDays: 0,
      loggedDays: 0,
    };

    const pendingQaza = [];

    const dhakaNow = new Date(Date.now() + 6 * 3600000);
    const todayIso = dhakaNow.toISOString().slice(0, 10);

    for (const log of logs) {
      const inYear = String(log.date || '').startsWith(`${year}-`);
      const isPastDay = String(log.date || '') < todayIso;
      const prayers = log.prayers || {};

      if (inYear) {
        yearlyStats.loggedDays += 1;
        yearlyStats.quranMinutes += Number(log.quran?.minutes) || 0;
        const hCount = Number(log.hadith?.count) || 0;
        yearlyStats.hadithTotal += hCount;
        if (hCount >= 3) yearlyStats.hadithGoalDays += 1;
      }

      for (const w of WAQTS) {
        const p = prayers[w] || { status: isPastDay ? 'qaza' : 'unlogged', qazaMadeUp: false };
        const rawStatus = VALID_STATUSES.includes(p.status) ? p.status : 'unlogged';
        const effectiveStatus =
          rawStatus === 'unlogged' && isPastDay ? 'qaza' : rawStatus;
        if (inYear) {
          if (effectiveStatus === 'jamaat') {
            yearlyStats.jamaat += 1;
            yearlyStats.onTime += 1;
          } else if (effectiveStatus === 'alone') {
            yearlyStats.alone += 1;
            yearlyStats.onTime += 1;
          } else if (effectiveStatus === 'qaza') {
            yearlyStats.qaza += 1;
            if (p.qazaMadeUp) yearlyStats.qazaMadeUp += 1;
            else yearlyStats.qazaPending += 1;
          }
        }
        if (effectiveStatus === 'qaza' && !p.qazaMadeUp) {
          pendingQaza.push({
            date: log.date,
            waqt: w,
            note: p.note || '',
          });
        }
      }
    }

    res.json({
      success: true,
      data: {
        logs,
        yearlyStats,
        pendingQaza,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// UPSERT daily namaz, quran, and hadith log by YYYY-MM-DD
export async function upsertNamazDay(req, res) {
  try {
    const { date } = req.params;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) {
      return res.status(400).json({ success: false, message: 'Valid YYYY-MM-DD date is required' });
    }

    const db = await getOrConnectDB();
    const existing = await db.collection(COLLECTION).findOne({ date });

    const prayers = normalizeDayPrayers(req.body.prayers ?? existing?.prayers ?? {});
    const quranRaw = req.body.quran ?? existing?.quran ?? {};
    const hadithRaw = req.body.hadith ?? existing?.hadith ?? {};

    const quran = {
      minutes: Math.max(0, Number(quranRaw.minutes) || 0),
      timeOfDay: String(quranRaw.timeOfDay || ''),
      surahOrJuz: String(quranRaw.surahOrJuz || ''),
      note: String(quranRaw.note || ''),
    };

    const hadith = {
      count: Math.max(0, Number(hadithRaw.count) || 0),
      target: 3,
      booksOrTopic: String(hadithRaw.booksOrTopic || ''),
      note: String(hadithRaw.note || ''),
    };

    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { date },
      {
        $set: {
          date,
          prayers,
          quran,
          hadith,
          updatedAt: new Date(),
        },
        $setOnInsert: {
          createdAt: new Date(),
        },
      },
      { upsert: true, returnDocument: 'after' }
    );

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

// MARK a Qaza prayer as made up with date, time, and details
export async function makeUpQazaPrayer(req, res) {
  try {
    const { date, waqt } = req.params;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || !WAQTS.includes(waqt)) {
      return res.status(400).json({ success: false, message: 'Invalid date or waqt' });
    }

    const qazaDetails = {
      date: String(req.body.date || new Date().toISOString().slice(0, 10)),
      time: String(req.body.time || ''),
      note: String(req.body.note || '').trim(),
    };

    const db = await getOrConnectDB();
    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { date },
      {
        $set: {
          [`prayers.${waqt}.status`]: 'qaza',
          [`prayers.${waqt}.qazaMadeUp`]: true,
          [`prayers.${waqt}.qazaDetails`]: qazaDetails,
          updatedAt: new Date(),
        },
      },
      { returnDocument: 'after' }
    );

    if (!result) {
      return res.status(404).json({ success: false, message: 'Day log not found' });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
