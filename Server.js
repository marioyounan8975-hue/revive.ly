const express = require('express');
const MusResponse = require('./Responses/MusResponse.js');
const { Result, UserProfile } = require('./Responses/UserLogin.js');

const app = express();
const port = process.env.PORT || 8080;
const config = require('./config.json');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic CORS support
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
    return;
  }
  next();
});

function getClientVersion(req) {
  return (
    req.headers['x-ss-version'] ||
    req.headers['x-app-version'] ||
    req.body.version ||
    req.body.version_name ||
    req.query.version ||
    req.query.version_name ||
    null
  );
}

function getClientPlatform(req) {
  return (
    req.headers['x-platform'] ||
    req.body.platform ||
    req.query.platform ||
    'ios'
  );
}

app.post('/rest/passport/v2/login', (req, res) => {
  if (config.IsLoginDisabled) {
    const response = new MusResponse('403', 'Logging in is temporarily disabled', 'Error', true, false, null, false, Date.now());
    res.status(403).json(response.toObject());
    return;
  }

  const clientVersion = getClientVersion(req);
  const clientPlatform = String(getClientPlatform(req)).toLowerCase();
  const expectedVersion = config.SupportedVersion;
  const expectedPlatform = String(config.SupportedPlatform).toLowerCase();

  if ((clientVersion && clientVersion !== expectedVersion) || clientPlatform !== expectedPlatform) {
    const response = new MusResponse(
      '426',
      `Unsupported client. This backend is configured for ${expectedPlatform} ${expectedVersion}.`,
      'Upgrade Required',
      true,
      false,
      null,
      false,
      Date.now()
    );
    res.status(426).json(response.toObject());
    return;
  }

  const response = new MusResponse(
    '200',
    'ok',
    'ok',
    false,
    false,
    new Result(
      new UserProfile(
        1,
        '1',
        'bid1',
        true,
        'ZRD',
        'ZRD',
        'https://i.ibb.co/82tTXyn/image.png',
        false,
        false,
        false,
        `Live with passion, live musical.ly (${expectedPlatform} ${expectedVersion})`,
        false,
        'ZRD',
        0,
        1337,
        1337,
        0,
        1,
        1337,
        1337,
        0,
        'Idk',
        false,
        'ShareURL',
        0,
        'https://i.ibb.co/82tTXyn/image.png',
        false,
        false,
        false,
        false,
        true,
        [],
        'Male',
        true,
        false,
        true,
        true,
        false,
        1,
        'US',
        'en_us',
        'UTC',
        0,
        0,
        'account@musical.ly',
        [],
        0,
        [],
        0
      ),
      true,
      {
        platform: expectedPlatform,
        version: expectedVersion,
      }
    ).toObject(),
    true,
    Date.now()
  );

  res.json(response.toObject());
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
