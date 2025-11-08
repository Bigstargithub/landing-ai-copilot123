import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-blue-50 to-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* 로고 */}
        <div className="mb-8 flex justify-center">
          <Image
            src="/logo.svg"
            alt="AI 창업 코파일럿 로고"
            width={80}
            height={80}
            priority
          />
        </div>

        {/* 메인 헤드라인 */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-[1.25]">
          어디서부터 시작해야 할지
          <br />
          <span className="text-blue-600">막막한 창업자</span>를 위한
        </h1>

        {/* 서브 헤드라인 */}
        <p className="text-xl sm:text-2xl text-gray-700 mb-8 leading-relaxed">
          AI가 당신의 사업 아이디어를 검증하고
          <br />
          실행 가능한 로드맵을 제시합니다
        </p>

        {/* 핵심 가치 제안 */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-10 border border-gray-100">
          <p className="text-lg text-gray-800 leading-relaxed">
            <span className="font-semibold text-blue-600">
              창업 아이디어는 있지만
            </span>{" "}
            어디서부터 시작해야 할지 모르시나요?
            <br />
            <span className="font-semibold text-blue-600">
              검증 방법을 몰라
            </span>{" "}
            시간과 비용을 낭비하고 계신가요?
            <br />
            <span className="font-semibold text-blue-600">
              구체적인 실행 계획
            </span>
            이 없어 막막하신가요?
          </p>
        </div>

        {/* CTA 버튼 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#cta"
            className="inline-block bg-blue-600 text-white text-lg font-semibold px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
          >
            무료로 시작하기
          </a>
          <p className="text-sm text-gray-600">
            5분이면 당신의 사업 방향을 확인할 수 있습니다
          </p>
        </div>
      </div>
    </section>
  );
}
