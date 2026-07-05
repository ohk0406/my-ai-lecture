import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Logo from "../components/Logo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "가능성연구소 | 오홍권 소장 프로필",
  description: "AI 기반 마케팅 및 오피스 오토메이션 교육·컨설팅 전문, 가능성연구소 오홍권 소장의 소개 페이지입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-800">
        {/* Navigation Header */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-18">
              <div className="flex-shrink-0">
                <Link href="/" className="flex items-center">
                  <Logo className="h-9 w-auto" />
                </Link>
              </div>
              <nav className="hidden md:flex space-x-8">
                <Link href="/" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
                  홈 (소개)
                </Link>
                <Link href="/profile" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
                  강사 프로필
                </Link>
                <Link href="/lectures" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors">
                  강의 실적
                </Link>
                <Link href="/apply" className="inline-flex items-center px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm">
                  강의 신청
                </Link>
              </nav>
              {/* Mobile apply button link */}
              <div className="flex md:hidden">
                <Link href="/apply" className="inline-flex items-center px-3 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                  강의 신청
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer Section */}
        <footer className="bg-slate-900 text-slate-400 border-t border-slate-850">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <Logo className="h-10 w-auto filter invert brightness-200" showText={true} />
                <p className="mt-4 text-sm text-slate-400 max-w-md">
                  가능성연구소는 인공지능(AI)과 오피스 오토메이션(RPA)을 통해 개인과 조직의 잠재력을 일깨우고, 실무 마케팅 혁신을 주도하는 교육 및 컨설팅 파트너입니다.
                </p>
              </div>
              <div className="space-y-3 text-sm">
                <h3 className="text-white font-bold text-base tracking-wider uppercase">Contact Info</h3>
                <div className="space-y-2">
                  <p className="flex items-center gap-2">
                    <span className="text-blue-400 font-bold">대표자:</span> 오홍권 소장
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-blue-400 font-bold">전화번호:</span> T. 02-407-8088 / M. 010-9369-8756
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-blue-400 font-bold">주소:</span> 서울특별시 송파구 중대로 144 미래빌딩 4층
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-blue-400 font-bold">강의 분야:</span> AI 활용 기반 마케팅 강의, 교육 설계 및 컨설팅
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-center text-slate-500">
              <p>&copy; {new Date().getFullYear()} 가능성연구소. All Rights Reserved. Designed for Excellence.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

