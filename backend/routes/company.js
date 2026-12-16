const express = require('express');

const router = express.Router();
const origin = 'https://manage.raxwo.net';

function photoUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value.trim(), origin);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

function publicList(path, key, filter, map) {
  return async (req, res) => {
    try {
      const upstream = await fetch(new URL(path, origin), {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(8000),
      });
      if (!upstream.ok) throw new Error(`Upstream HTTP ${upstream.status}`);

      const data = await upstream.json();
      if (data.success !== true || !Array.isArray(data[key])) {
        throw new Error('Unexpected upstream response');
      }

      res.set('Cache-Control', 'public, max-age=60');
      res.json({ [key]: data[key].filter(filter).map(map) });
    } catch (error) {
      console.warn(`[Company] Could not load ${key}:`, error.message);
      res.status(502).json({ message: `Could not load ${key} from Raxwo.` });
    }
  };
}

router.get('/careers', publicList('/api/recruitment/jobs?status=open', 'jobs',
  job => job?.status === 'open' && job._id && job.title,
  job => ({
    id: job._id,
    title: job.title,
    department: job.department,
    type: job.type,
    location: job.location,
    url: `${origin}/careers/${encodeURIComponent(job._id)}`,
  }),
));

router.get('/team', publicList('/api/employees/public-team', 'employees',
  employee => employee?._id && employee.userId?.name && employee.userId.isActive !== false,
  employee => ({
    id: employee._id,
    name: employee.userId.name,
    designation: employee.designation,
    department: employee.department,
    photo: photoUrl(employee.profilePhoto || employee.userId.avatar),
  }),
));

module.exports = router;
