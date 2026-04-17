const express = require('express');
const MusResponse = require('./Responses/MusResponse');
const { UserLoginResult, UserProfile } = require('./Responses/UserLogin');

const app = express();
const port = process.env.PORT || 8080;
const config = require('./config.json');

const demoFeed = [
  {
    musicalId: 'm_1001',
    userId: '1',
    username: 'zrd',
    title: 'Welcome back to musical.ly ✨',
    audioTitle: 'Original Sound',
    likes: 1337,
    comments: 42,
    shares: 17,
    durationSeconds: 15,
    streamUrl: 'https://example.com/stream/m_1001.m3u8',
    posterUrl: 'https://i.ibb.co/82tTXyn/image.png'
  },
  {
    musicalId: 'm_1002',
    userId: '2',
    username: 'retrocreator',
    title: 'iOS 6 vibes only',
    audioTitle: 'Throwback beat',
    likes: 900,
    comments: 16,
    shares: 8,
    durationSeconds: 14,
    streamUrl: 'https://example.com/stream/m_1002.m3u8',
    posterUrl: 'https://i.ibb.co/82tTXyn/image.png'
  }
];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  req.isLegacyIOSClient =
    (req.headers['user-agent'] || '').toLowerCase().includes('iphone os 6') ||
    req.headers['x-mus-client-version'] === '6.1.3';

  return next();
});

app.get('/', (_req, res) => {
  res.sendFile(`${__dirname}/public/index.html`);
});

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    app: config.ServerName,
    iosTarget: config.IOSCompatibilityTarget,
    timestamp: Date.now()
  });
});

app.post('/rest/passport/v2/login', (req, res) => {
  if (config.IsLoginDisabled) {
    const response = new MusResponse('403', 'Logging in is temporarily disabled', 'Error', true, false, null, false, Date.now());
    return res.status(403).json(response.toObject());
  }

  const { username = 'zrd' } = req.body;

  const profile = new UserProfile({
    id: 1,
    userId: '1',
    userIdBid: 'bid1',
    nickname: username,
    displayName: username,
    userHandle: username,
    iconUrl: 'https://i.ibb.co/82tTXyn/image.png',
    bio: 'Live with passion, live musical.ly',
    countryCode: 'US',
    languageCode: 'en_us',
    email: 'account@musical.ly',
    followsAmount: 1337,
    fansAmount: 1337,
    musicalLikedNum: 1337,
    likesNum: 1337
  });

  const response = new MusResponse(
    '200',
    'ok',
    'ok',
    false,
    false,
    new UserLoginResult(profile, true).toObject(),
    true,
    Date.now()
  );

  return res.json(response.toObject());
});

app.get('/rest/musical/v1/feed', (req, res) => {
  const payload = {
    iosLegacyClient: req.isLegacyIOSClient,
    feedStyle: req.isLegacyIOSClient ? 'ios-6.1.3' : 'default',
    items: demoFeed
  };

  const response = new MusResponse('200', 'ok', 'ok', false, false, payload, true, Date.now());
  return res.json(response.toObject());
});

app.get('/rest/user/v1/profile/:userId', (req, res) => {
  const { userId } = req.params;

  const profile = {
    userId,
    userHandle: userId === '1' ? 'zrd' : `user_${userId}`,
    displayName: userId === '1' ? 'ZRD' : `User ${userId}`,
    iconUrl: 'https://i.ibb.co/82tTXyn/image.png',
    bio: 'musical.ly revival profile',
    followers: 1337,
    following: 1337,
    likes: 1337
  };

  const response = new MusResponse('200', 'ok', 'ok', false, false, profile, true, Date.now());
  return res.json(response.toObject());
});

app.post('/rest/musical/v1/upload', (_req, res) => {
  const response = new MusResponse(
    '501',
    'Video upload is not implemented in this emulator yet',
    'Not Implemented',
    true,
    false,
    null,
    false,
    Date.now()
  );

  return res.status(501).json(response.toObject());
});

app.listen(port, () => {
  console.log(`revive.ly emulator is running on http://localhost:${port}`);
});
