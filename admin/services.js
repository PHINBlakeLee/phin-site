// 서비스 등록부 — 새 서비스는 여기에 한 항목만 추가하면 선택 화면(index.html)에 카드가 생긴다.
// 서비스마다 DB(Supabase 프로젝트)가 따로다. DB를 합치지 않고 화면만 한 주소로 모은다.
// anonKey 는 공개용 키(앱에도 들어 있다). service_role 키는 절대 넣지 않는다.
//
// login: 그 서비스 Supabase 에서 관리자가 로그인하는 방법 — 'password' | 'google' (여러 개 가능)
// reply: 문의에 답변을 쓸 수 있는 서비스인지 (admin_update_feedback 에 p_reply 가 있는지)
const ADMIN_EMAIL = 'blake@phin.health'; // 모든 서비스 공통 관리자 계정

const SERVICES = [
  {
    id: 'phin', name: 'PHIN', icon: '💪',
    desc: '건강 코칭 앱 — 피드백·콘텐츠·사용자·테스트',
    page: 'phin.html',
    supabase: {
      url: 'https://ytseevffdonnfxcgfzxe.supabase.co',
      anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl0c2VldmZmZG9ubmZ4Y2dmenhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NTg1OTYsImV4cCI6MjA5MjUzNDU5Nn0.HZOQ1bo7BAzxXbdLyTD-y_xPWgZD17SWZIc9LwIFnhA',
    },
    login: ['password'],
  },
  {
    id: 'silly-sports', name: '엉망진창 운동회', icon: '🏅',
    desc: '운동회 게임 — 버그 신고·게임 제안',
    page: 'service.html?s=silly-sports',
    supabase: {
      url: 'https://dnuvrdzkyftelzfvsvgq.supabase.co',
      anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRudXZyZHpreWZ0ZWx6ZnZzdmdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTAyNzg0MzIsImV4cCI6MjEwNTg1NDQzMn0.1VwvHPO_x0auY1clpzN9x1LkDiJfcPzoIz4jf30Uhzw',
    },
    login: ['google'], reply: true, // 답변은 v2 업그레이드 SQL(docs/261130_서비스별_문의_v2_업그레이드.sql) 적용 뒤부터 저장된다. 그 전에는 상태만 저장
  },
  {
    id: 'crowd-riot', name: 'CROWD RIOT', icon: '🎮',
    desc: '게임 서버 문의 — 버그 신고·제안',
    page: 'service.html?s=crowd-riot',
    supabase: {
      url: 'https://spnyollacrjtfpdttjih.supabase.co',
      anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwbnlvbGxhY3JqdGZwZHR0amloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3OTQwNTcsImV4cCI6MjExMTM3MDA1N30.F2RB5FR5qfJiWOnw-O2GkgMl2MRPHAghp_H2HjKlYIo',
    },
    login: ['password'], reply: true,
  },
  {
    id: 'routine-friends', name: '루틴 프랜즈', icon: '⏱️',
    desc: '하루 활동 타이머 앱 — 문의·건의·버그 신고',
    page: 'service.html?s=routine-friends',
    supabase: {
      url: 'https://jgwpamamwowujsjjoexk.supabase.co',
      anonKey: 'sb_publishable_dUV88QwvDzUthsVBnaP0rg_cM5lmErf', // 공개용 publishable 키(앱에 넣어도 안전)
    },
    login: ['password'], reply: true,
  },
  {
    id: 'edge-inquiry', name: '성형 문의함 (중화권)', icon: '🏥',
    desc: '대구 엣지성형외과 중화권 환자 문의 — 출처 추적·주간 집계 (환자 개인정보: 관리자만)',
    page: 'inquiry.html',
    supabase: {
      url: 'https://lhgzligegbdocksqpnxr.supabase.co',
      anonKey: 'sb_publishable_GglCKKpq8OnvTdD9QXMq_g_Xia4_MtH', // 공개용 publishable 키
    },
    login: ['password'], counts: 'inquiry', // counts: 선택 화면 건수를 admin_inq_counts 로 센다
  },
];
