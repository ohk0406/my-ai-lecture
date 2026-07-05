'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface LectureRecord {
  date: string;
  title: string;
  client: string;
  category: 'AI 마케팅' | '오피스 오토메이션' | '역량 강화';
}

export default function Lectures() {
  const [activeTab, setActiveTab] = useState<'전체' | 'AI 마케팅' | '오피스 오토메이션' | '역량 강화'>('전체');

  const lectureData: LectureRecord[] = [
    { date: '2026.06', title: 'ai메타버스 학과 대상 ai 점프업 캠프', client: '강릉영동대', category: 'AI 마케팅' },
    { date: '2026.05', title: 'ai활용 마케팅 강의', client: '용인시 산업진흥원', category: 'AI 마케팅' },
    { date: '2026.05', title: '2026년 소상공인 희망리턴패키지 AI 실전교육 (부울경)', client: '희망리턴패키지', category: 'AI 마케팅' },
    { date: '2026.04', title: '동양모듈코리아 2일차 AI 캠프', client: '경남테크노파크', category: 'AI 마케팅' },
    { date: '2026.04', title: 'ai 신직업항해 홍보영상 개발 교육', client: '단국대학교', category: 'AI 마케팅' },
    { date: '2026.02 ~ 06', title: '수원시 전체 공무원 대상 AI활용 오피스오토메이션, 마케팅 이미지 및 영상개발 교육', client: '수원시청', category: '오피스 오토메이션' },
    { date: '2026.01', title: '입주기업대상 AI활용 오피스오토메이션 교육', client: '국립경상대', category: '오피스 오토메이션' },
    { date: '2025.12 ~ 2026.01', title: '보물섬 프로젝트_승봉도 창업 리서치 워크숍', client: '경인여대', category: '역량 강화' },
    { date: '2025.12 ~ 2026.01', title: '보물섬 프로젝트_승봉도 주민 대상 AI 활용 교육', client: '경인여대', category: 'AI 마케팅' },
    { date: '2025.03 ~ 2025.12', title: 'AI활용 창업 마케팅 교육', client: '김포시', category: 'AI 마케팅' },
    { date: '2025.12', title: 'AI활용 마케팅 교육_AI툴부터 Figma까지', client: '헥사 플러스', category: 'AI 마케팅' },
    { date: '2025.11 ~ 12', title: 'AI활용 마케팅 실무 과정', client: '세종시', category: 'AI 마케팅' },
    { date: '2025.03 ~ 2025.11', title: 'AI활용 오피스 오토메이션 (기획~마케팅)', client: '경기대', category: '오피스 오토메이션' },
    { date: '2025.11', title: '스타트업을 위한 AI활용 오피스오토메이션 (기획~마케팅)', client: '국립한경대', category: '오피스 오토메이션' },
    { date: '2025.11', title: '입주 스타트업 마케팅 컨설팅', client: '국립한경대', category: '역량 강화' },
    { date: '2025.11', title: '강사직군자를 위한 AI활용 마케팅', client: '커리어웨이', category: 'AI 마케팅' },
    { date: '2025.10 ~ 11', title: 'AI 활용 교육_오피스오토메이션 AtoZ', client: '송파구청', category: '오피스 오토메이션' },
    { date: '2025.10', title: '경기도 AI 시군 특강', client: '고양시 / 경기도과학진흥원', category: 'AI 마케팅' },
    { date: '2025.10', title: '경기도 나는 강사다 _ 온라인 교육', client: '경기도과학진흥원', category: '역량 강화' },
    { date: '2025.09', title: '스타트업을 위한 AI활용 마케팅 교육', client: 'SBA', category: 'AI 마케팅' },
    { date: '2025.03 ~ 12', title: '경기대 평생교육원 _ AI활용 AtoZ', client: '경기대 평생교육원', category: 'AI 마케팅' },
    { date: '2025.05', title: '경기대 대학원생을 위한 AI활용 교육', client: '경기대', category: 'AI 마케팅' },
    { date: '2025.04', title: '교직원을 위한 AI활용 AtoZ', client: '대림대', category: '오피스 오토메이션' },
    { date: '2024.12 ~ 2025.01', title: '제주 디지텍 AI 활용 교육_공과대 연합', client: '어빌리티랩', category: 'AI 마케팅' },
    { date: '2025.01', title: '제주 WCC 대학 연합 AI활용 교육', client: '어빌리티랩', category: 'AI 마케팅' },
    { date: '2025.01', title: 'SK 신입사원 교육 실습', client: '패스트캠퍼스', category: '역량 강화' },
    { date: '2024.12', title: '대림대 우수선발 학생 대상 AI시대 창의 사고 특강', client: '대림대', category: '역량 강화' },
    { date: '2024.10 ~ 12', title: '경기도민강사 AI 온라인 과정_소상공인을 위한 AI활용 마케팅', client: '경기도과학진흥원', category: 'AI 마케팅' },
    { date: '2024.11', title: '충남대 AI 면접 교육', client: '충남대', category: '역량 강화' },
    { date: '2024.10', title: '제주 대학연합 AI 역량 강화 교육', client: '어빌리티랩', category: '역량 강화' },
    { date: '2024.08', title: '교직원 대상 AI 시대 핵심역량 커뮤니케이션', client: '명지전문대', category: '역량 강화' },
    { date: '2024.06', title: 'AI시대 강점전략', client: '어빌리티랩', category: '역량 강화' },
    { date: '2024.04', title: 'AI시대 핵심 역량 커뮤니케이션 전략', client: '어빌리티랩', category: '역량 강화' },
    { date: '2023.01 ~ 2024.03', title: 'AI시대 우리 아이 뇌발달 전략 과정 기획', client: '웅진씽크빅', category: '역량 강화' },
    { date: '2023.10', title: '차부장승진자 교육_AI 기반 혁신 사례 연구', client: 'LH', category: '오피스 오토메이션' },
    { date: '2023.09', title: '차부장승진자 교육_AI 시대 핵심 커뮤니케이션 전략', client: 'LH', category: '역량 강화' }
  ];

  const filteredLectures = activeTab === '전체' 
    ? lectureData 
    : lectureData.filter(lec => lec.category === activeTab);

  return (
    <div className="bg-slate-50 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">LECTURE ARCHIVE</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">강의 주제 및 출강 실적</h1>
          <p className="text-slate-500 text-sm sm:text-base font-light">
            풍부한 실무 및 강의 경험을 녹여내어 교육생의 수준과 요구사항에 커스터마이징된 고품격 교육을 실현합니다.
          </p>
        </div>

        {/* Focus Areas with generated images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          
          {/* AI Marketing Box */}
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all group">
            <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-100">
              <Image 
                src="/lecture-ai.png" 
                alt="AI 비즈니스 마케팅 강의"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="inline-block text-[10px] font-extrabold bg-blue-600 text-white px-2 py-0.5 rounded tracking-wide uppercase">
                  Subject 01
                </span>
                <h2 className="text-xl sm:text-2xl font-bold">AI 기반 비즈니스 마케팅 실무</h2>
              </div>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <p className="text-slate-600 text-sm leading-relaxed">
                생성형 AI(Gemini, ChatGPT) 및 이미지/영상 생성 툴을 실무 마케팅 파이프라인에 주입하여, 고도화된 콘텐츠 기획부터 제작 배포까지의 전 과정을 실습형으로 다룹니다.
              </p>
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">주요 교육 콘텐츠</p>
                <div className="flex flex-wrap gap-2">
                  {['AI 프롬프트 마케팅 기획', '소셜 미디어 광고 이미지 제작', '마케팅 영상 콘티 및 영상 개발', 'Figma 연계 AI 마케팅'].map((item, idx) => (
                    <span key={idx} className="text-xs bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                      ✨ {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Office Automation Box */}
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all group">
            <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-100">
              <Image 
                src="/lecture-office.png" 
                alt="스마트 오피스 오토메이션 강의"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="inline-block text-[10px] font-extrabold bg-blue-600 text-white px-2 py-0.5 rounded tracking-wide uppercase">
                  Subject 02
                </span>
                <h2 className="text-xl sm:text-2xl font-bold">스마트 오피스 오토메이션</h2>
              </div>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <p className="text-slate-600 text-sm leading-relaxed">
                공직사회 및 기업 임직원의 업무 효율 향상을 타겟으로 삼아 문서 작성, 데이터 요약, 단순 행정 업무를 비약적으로 자동화하는 스마트 워크 프로세스 설계 교육입니다.
              </p>
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">주요 교육 콘텐츠</p>
                <div className="flex flex-wrap gap-2">
                  {['AI 연계 공문서/보고서 기획', '엑셀 및 스프레드시트 업무 자동화', 'RPA(로봇 업무 자동화) 기초', '워크플로우 스마트 최적화'].map((item, idx) => (
                    <span key={idx} className="text-xs bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                      ✨ {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Detailed Lecture Records Section */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-150 pb-6 mb-8 gap-4">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">출강 실적 상세 내역</h2>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
              {(['전체', 'AI 마케팅', '오피스 오토메이션', '역량 강화'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    activeTab === tab 
                      ? 'bg-blue-600 text-white shadow-xs' 
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 text-xs font-bold tracking-wider uppercase bg-slate-50/50">
                  <th className="py-4 px-4">기간</th>
                  <th className="py-4 px-4">발주처 / 대상</th>
                  <th className="py-4 px-4">강의 및 프로젝트명</th>
                  <th className="py-4 px-4 text-center">분야</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredLectures.map((lec, index) => (
                  <tr key={index} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-4 font-semibold text-slate-500 whitespace-nowrap">{lec.date}</td>
                    <td className="py-4 px-4 font-bold text-slate-900">{lec.client}</td>
                    <td className="py-4 px-4 text-slate-600">{lec.title}</td>
                    <td className="py-4 px-4 text-center whitespace-nowrap">
                      <span className={`inline-block text-[10px] font-bold px-2.5 py-1 rounded-md border ${
                        lec.category === 'AI 마케팅' 
                          ? 'bg-blue-50 text-blue-600 border-blue-100'
                          : lec.category === '오피스 오토메이션'
                          ? 'bg-purple-50 text-purple-600 border-purple-100'
                          : 'bg-amber-50 text-amber-600 border-amber-100'
                      }`}>
                        {lec.category}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredLectures.length === 0 && (
              <p className="text-center text-slate-400 py-12">선택한 분야의 출강 실적이 없습니다.</p>
            )}
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-150 text-center">
            <p className="text-xs text-slate-400">
              * 위 실적 외에도 기업 사내 교육, 워크숍 컨설팅 등 다수의 기획 및 진행 이력이 존재합니다.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
