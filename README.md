# MeetFlow Backend

Video meeting backend with recording capabilities.

## Setup

```bash
npm install
npm run dev
```

## API Endpoints

### Meetings
- POST `/api/meetings/create` - Create new meeting
- GET `/api/meetings/:meetId` - Get meeting details
- POST `/api/meetings/:meetId/end` - End meeting

### Recordings
- POST `/api/recordings/save` - Save recording (multipart/form-data)
- GET `/api/recordings` - Get all recordings
- GET `/api/recordings/meet/:meetId` - Get recordings by meeting

## Socket Events

### Client → Server
- `join-meeting` - Join a meeting room
- `offer` - Send WebRTC offer
- `answer` - Send WebRTC answer
- `ice-candidate` - Send ICE candidate
- `leave-meeting` - Leave meeting

### Server → Client
- `user-joined` - New user joined
- `user-left` - User left
- `offer` - Receive offer
- `answer` - Receive answer
- `ice-candidate` - Receive ICE candidate

## Recording Types
- **A** - Person A only
- **B** - Person B only
- **AB** - Both persons combined
