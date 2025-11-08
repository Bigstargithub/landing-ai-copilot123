export default function Features() {
  const features = [
    {
      icon: "🎯",
      title: "빠른 방향 설정",
      description:
        "AI가 당신의 사업 아이디어를 분석하고, 명확한 방향성을 제시합니다. 더 이상 어디서부터 시작해야 할지 고민하지 마세요.",
      benefit: "시간 절약: 수주에서 수일로",
    },
    {
      icon: "💰",
      title: "무료/저비용 검증",
      description:
        "큰 비용을 들이기 전에 아이디어를 검증하세요. 실패 비용을 최소화하고 성공 확률을 높입니다.",
      benefit: "비용 절감: 수백만원 → 거의 무료",
    },
    {
      icon: "🗺️",
      title: "창업 로드맵 제공",
      description:
        "아이디어부터 실행까지 단계별 가이드를 제공합니다. 무엇을 언제 해야 하는지 명확하게 알 수 있습니다.",
      benefit: "실행력 향상: 계획에서 행동으로",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            AI 창업 코파일럿이 제공하는 가치
          </h2>
          <p className="text-lg text-gray-600">
            당신의 창업 여정을 성공으로 이끄는 세 가지 핵심 요소
          </p>
        </div>

        {/* 기능 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow border border-gray-100"
            >
              {/* 아이콘 */}
              <div className="text-5xl mb-4">{feature.icon}</div>

              {/* 제목 */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>

              {/* 설명 */}
              <p className="text-gray-700 mb-4 leading-relaxed">
                {feature.description}
              </p>

              {/* 혜택 */}
              <div className="bg-blue-100 rounded-lg px-4 py-2 inline-block">
                <p className="text-sm font-semibold text-blue-800">
                  {feature.benefit}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 추가 신뢰 요소 */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-blue-50 rounded-2xl p-8 border border-gray-100">
            <p className="text-lg text-gray-800 leading-relaxed">
              <span className="font-bold text-blue-600">
                창업 초보자도 쉽게 시작할 수 있습니다.
              </span>
              <br />
              복잡한 전문 용어 없이, 누구나 이해할 수 있는 명확한 가이드를
              제공합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
