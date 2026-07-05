'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Apply() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    phone: '',
    email: '',
    subject: 'AI 마케팅',
    schedule: '',
    audience: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="bg-slate-50 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">GET IN TOUCH</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">강의 및 컨설팅 신청</h1>
          <p className="text-slate-500 text-sm sm:text-base font-light">
            교육 주제, 대상자, 세부 요구사항에 맞춘 최적의 맞춤 커리큘럼을 준비해 드립니다. 아래 양식을 작성해 주시면 24시간 내에 연락드리겠습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Company */}
                  <div>
                    <label htmlFor="company" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      기관 / 단체명 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="company"
                      id="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="예: 가능성 주식회사, OO시청"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                    />
                  </div>

                  {/* Contact Name */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      담당자 성함 / 직함 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="예: 홍길동 대리"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      연락처 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="예: 010-1234-5678"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      이메일 주소 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="예: contact@domain.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Subject Topic */}
                  <div>
                    <label htmlFor="subject" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      희망 교육 주제 <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="subject"
                      id="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm bg-white transition-all"
                    >
                      <option value="AI 마케팅">AI 기반 비즈니스 마케팅 실무</option>
                      <option value="오피스 오토메이션">스마트 오피스 오토메이션 (업무 자동화)</option>
                      <option value="역량 강화">심리 상담 & 미술치료 연계 워크숍</option>
                      <option value="복합 교육/컨설팅">종합 디지털 혁신(DX) 및 마케팅 컨설팅</option>
                      <option value="기타">기타 맞춤 교육 문의</option>
                    </select>
                  </div>

                  {/* Schedule */}
                  <div>
                    <label htmlFor="schedule" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      희망 교육 일정 <span className="text-slate-400 font-light">(선택)</span>
                    </label>
                    <input
                      type="text"
                      name="schedule"
                      id="schedule"
                      value={formData.schedule}
                      onChange={handleChange}
                      placeholder="예: 2026년 8월 중, 총 4시간"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                    />
                  </div>
                </div>

                {/* Audience details */}
                <div>
                  <label htmlFor="audience" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    교육 대상 및 예상 인원 <span className="text-slate-400 font-light">(선택)</span>
                  </label>
                  <input
                    type="text"
                    name="audience"
                    id="audience"
                    value={formData.audience}
                    onChange={handleChange}
                    placeholder="예: 마케팅팀 팀원 15명 내외, 신입사원 50명 등"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    교육 세부 요구사항 / 추가 전달 사항
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="희망하시는 교육 세부 내용이나 특이 사항이 있으시면 입력해 주세요."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-base rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      제출 중...
                    </>
                  ) : (
                    '강의 신청서 제출하기'
                  )}
                </button>
              </form>
            ) : (
              // Success Feedback Screen
              <div className="py-12 px-4 text-center space-y-6 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
                  ✓
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">강의 신청 접수 완료</h2>
                  <p className="text-slate-500 text-sm max-w-md mx-auto">
                    소중한 신청 감사드립니다. 입력해 주신 연락처와 요구사항을 토대로 오홍권 소장이 직접 세부 검토 후 신속히 연락해 드리겠습니다.
                  </p>
                </div>
                <div className="pt-6">
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="inline-flex items-center justify-center px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                  >
                    새로운 신청 접수하기
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Contact Details / Address */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Direct Contact info */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <h3 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-1.5 h-5 bg-blue-600 rounded-full inline-block"></span>
                빠른 직통 문의
              </h3>
              
              <div className="space-y-4 text-sm text-slate-600">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">사무실 대표 전화</p>
                  <p className="font-bold text-slate-900 text-base">T. 02-407-8088</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">소장 직통 휴대전화</p>
                  <p className="font-bold text-slate-900 text-base">M. 010-9369-8756</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">주요 업무 영역</p>
                  <p className="text-slate-800">AI활용 기반 마케팅 강의, 스마트 행정/오피스 오토메이션 교육 설계 및 비즈니스 마케팅 컨설팅</p>
                </div>
              </div>
            </div>

            {/* Office Map / Location Info */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-1.5 h-5 bg-blue-600 rounded-full inline-block"></span>
                연구소 위치
              </h3>
              
              <div className="space-y-3 text-sm text-slate-600">
                <div className="bg-slate-100/60 border border-slate-200 rounded-xl p-4 space-y-2">
                  <p className="font-semibold text-slate-900">가능성연구소 서울 오피스</p>
                  <p className="text-xs leading-relaxed text-slate-500">
                    서울특별시 송파구 중대로 144 미래빌딩 4층 (가락동 79-5)
                  </p>
                </div>
                
                <div className="text-xs space-y-1.5 text-slate-400 pt-2 leading-relaxed">
                  <p>🚆 지하철 이용 시: <strong>3호선/8호선 가락시장역</strong> 4번 출구 도보 5분</p>
                  <p>🚗 주차 안내: 미래빌딩 내 유료 주차 지원 가능 (방문 전 사전 문의 권장)</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
