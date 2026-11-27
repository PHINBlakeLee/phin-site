// 서비스 등록부 — 새 서비스는 여기에 한 항목만 추가하면 문(index.html)에 카드가 생긴다.
// 서비스마다 DB(Supabase 프로젝트)가 따로다. DB를 합치지 않고 화면만 한 주소로 모은다.
// anonKey 는 공개용 키(앱에도 들어 있다). service_role 키는 절대 넣지 않는다.
//
// supabase 가 없으면 "준비 중" 카드로 보인다.
// login: 'google' | 'password' | 'otp'(이메일 로그인 링크) — 그 서비스 Supabase 에서 관리자가 로그인하는 방법
// reply: 문의에 답변을 쓸 수 있는 서비스인지 (admin_update_feedback 에 p_reply 가 있는지)
const SERVICES = [
  {
    id: 'phin', name: 'PHIN', icon: '💪',
    desc: '건강 코칭 앱 — 피드백·콘텐츠·사용자·테스트',
    page: 'phin.html',
  },
  {
    id: 'silly-sports', name: '엉망진창 운동회', icon: '🏅',
    desc: '운동회 게임 — 버그 신고·게임 제안',
    page: 'service.html?s=silly-sports',
    supabase: {
      url: 'https://dnuvrdzkyftelzfvsvgq.supabase.co',
      anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRudXZyZHpreWZ0ZWx6ZnZzdmdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAyNzg0MzIsImV4cCI6MjEwNTg1NDQzMn0.1VwvHPO_x0auY1clpzN9x1LkDiJfcPzoIz4jf30Uhzw',
    },
    login: 'google', reply: false,
  },
  {
    id: 'crowd-riot', name: 'CROWD RIOT', icon: '🎮',
    desc: '게임 서버 문의 — 버그 신고·제안',
    page: 'service.html?s=crowd-riot',
    supabase: {
      url: 'https://spnyollacrjtfpdttjih.supabase.co',
      anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwbnlvbGxhY3JqdGZwZHR0amloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3OTQwNTcsImV4cCI6MjExMTM3MDA1N30.F2RB5FR5qfJiWOnw-O2GkgMl2MRPHAghp_H2HjKlYIo',
    },
    login: 'otp', reply: true,
  },
];
