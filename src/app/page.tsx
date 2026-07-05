import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white overflow-hidden py-20 lg:py-28">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
                💡 AI & Work Automation Leader
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none">
                AI와 자동화로<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400">
                  비즈니스의 가능성
                </span>
                을 열다
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                실무형 생성형 AI 활용부터 스마트 워크프로세스 구축까지, 
                <strong className="text-white font-semibold"> 가능성연구소 오홍권 소장</strong>이 
                기업과 공공기관의 디지털 혁신(DX)을 선도하는 맞춤형 직무 교육을 제안합니다.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Link
                  href="/apply"
                  className="px-6 py-3.5 text-sm font-bold text-slate-900 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-500 hover:to-blue-600 rounded-lg shadow-lg shadow-blue-500/20 transition-all hover:scale-105"
                >
                  강의 및 컨설팅 신청
                </Link>
                <Link
                  href="/profile"
                  className="px-6 py-3.5 text-sm font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-all"
                >
                  프로필 & 경력 보기
                </Link>
              </div>
            </div>
            {/* Right Photo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group">
                {/* Background glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-sky-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden p-3 shadow-2xl">
                  <div className="relative w-72 h-96 sm:w-80 sm:h-[420px] rounded-xl overflow-hidden">
                    <Image
                      src="/profile.jpg"
                      alt="오홍권 소장 프로필 사진"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover object-top hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  {/* Badge overlay */}
                  <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur border border-slate-700/50 rounded-xl p-3 text-center">
                    <p className="text-xs text-blue-400 font-semibold tracking-wider uppercase">Google Certified</p>
                    <p className="text-sm font-bold text-white mt-0.5">구글 공인 GEMINI 교육 전문가</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capability Section */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-xs font-bold text-blue-600 tracking-widest uppercase">CORE EXPERTISE</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              실무 혁신을 위한 핵심 교육 영역
            </p>
            <p className="text-slate-500 text-sm sm:text-base">
              이론에 그치지 않고, 교육 즉시 현업에 바로 적용할 수 있는 초밀착 실무 커리큘럼을 약속드립니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {/* Card 1 */}
            <div className="flex flex-col bg-slate-50 border border-slate-200/60 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">AI 비즈니스 마케팅</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Gemini, Midjourney 등 최신 AI 툴을 활용하여 기획서 작성부터 광고 이미지, 홍보 영상 제작까지 마케팅 전 영역에 AI를 녹여내는 실전 실습을 제공합니다.
              </p>
              <Link href="/lectures" className="mt-auto text-blue-600 hover:text-blue-700 text-sm font-bold inline-flex items-center gap-1">
                강의 상세 정보 <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </Link>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col bg-slate-50 border border-slate-200/60 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">스마트 오피스 오토메이션</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                공무원 및 직장인을 대상으로 스프레드시트 자동화, 보고서 양식 AI 템플릿화 등 단순 반복 업무를 파괴하고 10배 이상 속도를 내는 오토메이션 워크플로우를 전수합니다.
              </p>
              <Link href="/lectures" className="mt-auto text-blue-600 hover:text-blue-700 text-sm font-bold inline-flex items-center gap-1">
                강의 상세 정보 <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </Link>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col bg-slate-50 border border-slate-200/60 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">심리 상담 & 미술치료 연계</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                경기대 미술치료학 박사 과정을 수료한 임상 경험을 바탕으로, 조직 활성화 과정 및 사내 직무 스트레스 관리, 마음 돌봄과 인지 발달 상담 기법을 접목한 인재 역량 강화 솔루션을 제공합니다.
              </p>
              <Link href="/profile" className="mt-auto text-blue-600 hover:text-blue-700 text-sm font-bold inline-flex items-center gap-1">
                이력 및 저서 보기 <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Partners Section */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold text-slate-500 uppercase tracking-widest mb-10">대표 출강 및 파트너 기관</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
            {['수원시청', '경기대학교', '인천경인여대', '한국토지주택공사(LH)', '웅진씽크빅'].map((partner, index) => (
              <div 
                key={index}
                className="flex items-center justify-center p-6 bg-white border border-slate-200/60 rounded-xl shadow-xs hover:border-blue-400 transition-colors"
              >
                <span className="font-bold text-slate-700 tracking-wide text-sm sm:text-base">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mini Profile Summary */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-xs font-bold text-blue-600 tracking-widest uppercase">MEET THE INSTRUCTOR</h2>
              <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                소장 오홍권 프로필
              </p>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-light">
                경영학 마케팅 석사와 미술치료학 박사 과정을 수료하여 기술과 인간 본질에 대한 다층적인 안목을 가지고 있습니다. 
                대기업 미래교육 사업 총괄(웅진씽크빅 PM/본부장 등)에서 출발해 공공기관 전사 공무원 대상 AI 실무 선도 강사로 지정되기까지, 교육 현장에서 수많은 변화와 성과를 만들어 왔습니다.
              </p>
              <ul className="space-y-3.5 text-slate-700 text-sm">
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                  <strong>현) 가능성연구소 소장</strong> / 드림심리상담센터 센터장
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                  <strong>현) 경기도 도지사 임명 AI도민강사</strong> (2024~2027)
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                  <strong>자격) 구글 공인 GEMINI 교육 전문가</strong>
                </li>
              </ul>
              <div className="pt-4">
                <Link
                  href="/profile"
                  className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 border-b-2 border-blue-600 pb-1 hover:border-blue-700 transition-colors"
                >
                  상세 이력 및 저서 보러가기 &rarr;
                </Link>
              </div>
            </div>
            {/* Business Card Section */}
            <div className="flex justify-center">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-md w-full shadow-lg">
                <p className="text-xs font-bold text-slate-400 mb-4 tracking-wider uppercase">Business Card</p>
                <div className="relative w-full aspect-[1.8] rounded-xl overflow-hidden shadow-md border border-slate-200">
                  <Image
                    src="/card.png"
                    alt="오홍권 소장 명함 이미지"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-8">
          <p className="text-blue-400 text-sm font-extrabold tracking-widest uppercase">POSSIBILITY INSTITUTE</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            지금 귀 기관의 디지털 잠재력을<br />
            일깨워 보세요
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            필요로 하시는 강의 주제, 교육 대상, 일정에 맞춘 맞춤형 교안 설계 및 커리큘럼 상담이 즉시 가능합니다.
          </p>
          <div className="pt-4">
            <Link
              href="/apply"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-lg shadow-xl transition-all hover:scale-105"
            >
              강의/컨설팅 즉시 신청하기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

