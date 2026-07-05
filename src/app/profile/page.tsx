import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Profile() {
  const experiences = [
    {
      period: '2024.10 ~ 현재',
      company: '가능성연구소',
      role: '연구소장',
      description: 'AI 및 마케팅 실무 교육 과정 총괄, 생성형 AI 도구 기반 디지털 혁신(DX) 코칭.',
    },
    {
      period: '2024.08 ~ 현재',
      company: '드림심리상담센터 / 드림 ABA 연구소',
      role: '센터장',
      description: '센터 전반 경영 및 심리·미술치료 연계 조직 활성화 솔루션 상담.',
    },
    {
      period: '2024.10 ~ 2027.10',
      company: '경기도청',
      role: '경기도 AI도민강사 (도지사 위촉)',
      description: '경기도민 및 지역 소상공인 대상 인공지능 실무 역량 강화 교육 출강.',
    },
    {
      period: '2025.03 ~ 2025.12',
      company: '경기대학교 평생교육원',
      role: 'AI활용 마케팅 외래교수',
      description: '생성형 AI 기술을 접목한 최신 디지털 마케팅 전략 학부 및 성인교육 강의.',
    },
    {
      period: '2021.06 ~ 2025.07',
      company: '웅진씽크빅 미래본부',
      role: 'Brain Check 프로젝트 총괄 PM',
      description: 'KAIST 협업 아동 인지검사 서비스 런칭, 문해력 학원사업 기획 및 엄마고민상담소 플랫폼 리드.',
    },
    {
      period: '2020.06 ~ 2021.05',
      company: '웅진씽크빅 미래본부',
      role: '마케팅 총괄 팀장',
      description: '미래본부 에듀테크 서비스 전사 마케팅 캠페인 기획 및 총괄.',
    },
    {
      period: '2019.12 ~ 2020.05',
      company: '웅진씽크빅 미래교육팀',
      role: '차장 (인지발달검사 개발 담당)',
      description: '아동 인지 및 발달 검사 도구 개발 프로젝트 수행.',
    },
    {
      period: '2018.08 ~ 2019.11',
      company: '㈜웅진 터키법인 (웅진에버스카이)',
      role: '마케팅 총괄 본부장',
      description: '해외 법인 마케팅 인프라 구축 및 글로벌 마케팅 세일즈 지휘.',
    },
    {
      period: '2016.05 ~ 2018.07',
      company: '웅진씽크빅 인사팀',
      role: '차장 (조직문화 및 전사교육 담당)',
      description: '임직원 역량 개발(HRD) 교육 설계 및 조직 활성화 프로그램 기획·운영.',
    },
  ];

  const educations = [
    {
      degree: '박사 수료',
      major: '경기대학교 일반대학원 미술치료학과',
      period: '2023.08 ~ 2026.08',
      details: '인간의 심리와 미술 매체를 활용한 정서적 안정 및 인지치료 연구.',
    },
    {
      degree: '석사 졸업',
      major: '한국방송통신대학교 경영대학원 마케팅전공',
      period: '2021.08 ~ 2023.08',
      details: '고객 행동 분석과 현대 비즈니스 디지털 마케팅 연구.',
    },
    {
      degree: '학사 졸업',
      major: '한국외국어대학교 아랍어통번역학과',
      period: '1997.03 ~ 2006.08',
      details: '글로벌 언어 커뮤니케이션 및 텍스트 분석 기초.',
    },
  ];

  const certifications = [
    { title: '구글 공인 GEMINI 교육 전문가', date: '2026.04', issuer: 'Google' },
    { title: '구글 EDUCATOR L2 (고급)', date: '2026.04', issuer: 'Google' },
    { title: '경기도 AI도민강사 위촉', date: '2024.08', issuer: '경기도지사' },
    { title: '김포시 평생교육원 AI 강사 위촉', date: '2025.03', issuer: '김포시' },
  ];

  const books = [
    {
      title: '괜찮다고 말해주는 연습',
      pubDate: '2025.05',
      publisher: 'E퍼플',
      tag: 'AI활용 출판',
      description: '인공지능 도구를 실전 저술 활동에 적용하여 집필한 인문 심리 도서로, 독자들의 마음에 깊은 위로를 전하는 메시지를 담고 있습니다.',
    },
    {
      title: '작은 선하나가 나를 안아줄 때',
      pubDate: '2025.12',
      publisher: 'E퍼플',
      tag: 'AI활용 공저',
      description: '미술치료적 관점과 AI 어시스턴트의 협업을 통해 창작된 감성 에세이집으로, 치유의 선과 텍스트를 결합한 실험적인 저작입니다.',
    },
  ];

  return (
    <div className="bg-slate-50 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-2xl overflow-hidden border-4 border-blue-50 shadow-md">
                <Image
                  src="/profile.jpg"
                  alt="오홍권 소장 프로필 사진"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <span className="inline-block text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
                Possibility Institute Director
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                오홍권 소장 <span className="text-lg font-medium text-slate-500 ml-2">Oh Hong-Kwon</span>
              </h1>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
                경영학 마케팅 석사와 미술치료학 박사 과정을 수료하여 기술과 인간 본질에 대한 다층적인 안목을 가지고 있습니다. 
                대기업 미래교육 사업 총괄(웅진씽크빅 PM/본부장 등)에서 출발해 공공기관 전사 공무원 대상 AI 실무 선도 강사로 지정되기까지, 교육 현장에서 수많은 변화와 성과를 만들어 왔습니다.
              </p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-2">
                {certifications.slice(0, 2).map((cert, index) => (
                  <span key={index} className="text-xs bg-slate-100 text-slate-700 font-semibold px-3 py-1.5 rounded-lg border border-slate-200">
                    🏆 {cert.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Timeline Experience */}
          <div className="lg:col-span-8 space-y-12">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-8 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-blue-600 rounded-full inline-block"></span>
                경력 사항
              </h2>
              <div className="relative border-l-2 border-blue-100 ml-4 space-y-10">
                {experiences.map((exp, idx) => (
                  <div key={idx} className="relative pl-8">
                    {/* Timeline node */}
                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-blue-600"></div>
                    <span className="text-xs font-bold text-blue-600 tracking-wider block mb-1">
                      {exp.period}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      {exp.company} <span className="text-sm font-medium text-slate-500 ml-2">| {exp.role}</span>
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Education, Certs, and Books */}
          <div className="lg:col-span-4 space-y-12">
            {/* Education Section */}
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-8 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-blue-600 rounded-full inline-block"></span>
                학적 사항
              </h2>
              <div className="space-y-6">
                {educations.map((edu, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
                    <span className="text-xs font-bold text-slate-400 block mb-1">{edu.period}</span>
                    <h3 className="font-bold text-slate-950 text-sm sm:text-base">
                      {edu.major} <span className="text-blue-600 text-xs font-semibold block sm:inline sm:ml-1">({edu.degree})</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">{edu.details}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Section */}
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-8 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-blue-600 rounded-full inline-block"></span>
                자격 및 위촉
              </h2>
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm border-b border-slate-100 last:border-0 pb-3 last:pb-0">
                    <div>
                      <p className="font-bold text-slate-800">{cert.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{cert.issuer}</p>
                    </div>
                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded font-semibold whitespace-nowrap">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Books Section */}
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-8 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-blue-600 rounded-full inline-block"></span>
                저서 및 출판
              </h2>
              <div className="space-y-6">
                {books.map((book, idx) => (
                  <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <span className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                        {book.tag}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">{book.pubDate}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base">《{book.title}》</h3>
                    <p className="text-xs text-slate-400">출판사: {book.publisher}</p>
                    <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
                      {book.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
