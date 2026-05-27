document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. 외부 탭 (Level 1: 특허 전환) 로직
  // ==========================================
  const outerTabBtns = document.querySelectorAll('.outer-tab-btn');
  const patentSections = document.querySelectorAll('.patent-section');

  outerTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // 모든 외부 탭 버튼 active 제거
      outerTabBtns.forEach(b => b.classList.remove('active'));
      // 모든 특허 섹션 비활성화
      patentSections.forEach(sec => sec.classList.remove('active'));
      
      // 클릭한 버튼 및 타겟 섹션 활성화
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      document.getElementById(targetId).classList.add('active');
    });
  });

  // ==========================================
  // 2. 내부 탭 (Level 2: 기능 전환) 로직
  // ==========================================
  // 각 특허 섹션별로 독립적으로 동작하도록 이벤트 위임(Event Delegation) 사용
  patentSections.forEach(section => {
    const innerTabBtns = section.querySelectorAll('.tab-btn');
    const innerTabContents = section.querySelectorAll('.tab-content');

    innerTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // 현재 섹션 내의 모든 탭 버튼 active 제거
        innerTabBtns.forEach(b => b.classList.remove('active'));
        // 현재 섹션 내의 모든 탭 콘텐츠 비활성화
        innerTabContents.forEach(c => c.classList.remove('active'));
        
        // 클릭한 내부 탭 활성화
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
      });
    });
  });

  // ==========================================
  // 3. 유사특허 5건 마스터-디테일 전환 로직
  // ==========================================
  // 유사특허 5건의 명세 데이터 정의 (유사성, 침해 위험도, 자사 대응 전략 등)
  const similarPatentsData = {
    "1": {
      no: "등록 10-2523456",
      title: "지리정보시스템(GIS)을 이용한 토지이용규제 및 입지 적합성 자동 분석 시스템",
      applicant: "(주)씨아이디디",
      similarity: "94%",
      risk: "주의 (Medium)",
      riskClass: "risk-medium",
      summary: "대상 필지의 공간 정보 데이터를 수집하고, 데이터베이스화된 행정구역별 조례 규제 항목들과 대조하여 토지이용 규제 적합 여부를 필터링하고 입지 분석 적합성 등급을 도출하는 시스템.",
      reason: "공간 정보를 가공하여 행정 조례 규제와 매핑 및 적합 여부를 판별한다는 점에서 자사 기술과 비교 대상 경쟁사 특허(특허 1)의 규제 판정 흐름과 밀접한 연관성을 가집니다.",
      strategy: "해당 특허는 사전 구조화된 규칙 데이터베이스에 기인하여 일대일 매칭 형태로 입지 적합성을 판단합니다. 반면, 자사는 기계 학습(ML/AI) 기반의 예측 알고리즘 레이어를 도입하여 가중치 방식의 분석 모듈 추천 및 자동화 조합을 수행하므로, 단순 규칙 판단 로직을 기술적으로 크게 고도화하고 우회하였습니다."
    },
    "2": {
      no: "등록 10-2341234",
      title: "머신러닝 기반의 부동산 개발 사업성 및 사업비 예측 시스템",
      applicant: "한국부동산연구소",
      similarity: "88%",
      risk: "안전 (Low)",
      riskClass: "risk-low",
      summary: "부동산 개발 대상 필지의 다양한 조건(경사도, 용도지역, 공시지가, 인근 시세 등)을 입력으로 받아 기계학습 모델을 활용하여 인근 개발 사례와 대조함으로써 적정 개발 규모와 예측 사업비를 자동 출력하는 장치.",
      reason: "대상지의 공간 통계를 추출하고 사업비를 자동 계산하여 최종 보고서를 출력하는 프로세스 측면에서 특허 2와 기능적으로 결합된 부분이 존재합니다.",
      strategy: "자사는 단일 PC 기반의 정적 분석 방식 대신, 가상 분산 연산 엔진(Spark 등)을 활용한 빅데이터 고속 처리 기술을 사용하며 웹 대시보드 환경에서 시나리오 수치 변경 시 결과값만 부분 재연산하는 동적 빌더(Incremental Run) 아키텍처를 취하고 있어, 기술 구성과 사용자 조작 흐름에서 원천적 차별성이 있습니다."
    },
    "3": {
      no: "등록 10-2619876",
      title: "공공 공간정보 오픈 API 기반의 실시간 토지 개발행위 규제 분석 및 보고서 생성 장치",
      applicant: "(주)지오스페이스",
      similarity: "91%",
      risk: "경계 (High)",
      riskClass: "risk-high",
      summary: "공공 정보 포털의 공간데이터 오픈 API를 연동하여 대상 필지의 규제 상태를 실시간 수집하고, 분석 규칙과 매핑하여 항목별 규제 여부가 기술된 분석 보고서(PDF 등)를 클라이언트 단에서 자동 빌드하는 장치.",
      reason: "실시간 API 연동 및 웹 환경 보고서 생성이라는 아키텍처적 지향점이 자사의 웹 클라이언트 리포트 빌더 기술과 상당히 유사하여 핵심 모니터링이 필요한 대상입니다.",
      strategy: "단순 API 수집 및 정적 렌더링에 머무른 해당 특허와 달리, 자사는 비구조화 조례 텍스트 원문을 자연어 처리(NLP) 엔진을 통해 구문 파싱하여 기준 규제 수치 데이터베이스를 능동적으로 자동 갱신 및 보정하는 백엔드 학습 파이프라인을 추가하여 기술적 진입 장벽을 더욱 공고히 하였습니다."
    },
    "4": {
      no: "등록 10-2487654",
      title: "항공사진 및 수치지도 기반의 지형 표고경사도 추출을 통한 개발 적합 필지 선별 장치",
      applicant: "대우건설(주)",
      similarity: "85%",
      risk: "안전 (Low)",
      riskClass: "risk-low",
      summary: "항공 측량 스캔 이미지와 등고선 수치지도를 정합하여 분석 대상지의 정확한 지형 경사 분석 및 평균 표고 계산을 수행하고, 기준 범위를 통과하는 필지만을 개발 후보지로 판정 및 추출해주는 기술.",
      reason: "수치지형도를 기반으로 평균 경사도, 평균 표고를 기하학적으로 연산하여 개발 기준 충족 여부를 판단하는 물리적 공간 클리핑 가공 기법이 겹칩니다.",
      strategy: "자사는 1차, 2차의 정적인 자르기(클리핑) 버퍼 연산에 의존하는 기존 방식과 달리, 대상 필지 지형의 복잡도와 연산 가중치를 실시간 계산하여 클리핑 반경을 유동적으로 정밀 제어하는 '다이나믹 적응형 클리핑' 기술을 구현함으로써 특허 침해 여부를 회피하고 연산 속도를 대폭 단축시켰습니다."
    },
    "5": {
      no: "등록 10-2213456",
      title: "블록체인 기반의 토지 보상 평가 및 개발 비용 검증 시스템",
      applicant: "한국토지주택공사",
      similarity: "79%",
      risk: "안전 (Low)",
      riskClass: "risk-low",
      summary: "토지 수용 보상 가격 산출 기준과 실제 보상 이력 데이터를 블록체인 네트워크에 공유하고, 분산 원장을 대조함으로써 개발 비용 및 보상 산정 보고서의 무결성을 기하급수적으로 검증하고 보증하는 방법.",
      reason: "개발 비용 검토서의 보상비 산정 및 검증 로직에 공공 데이터와 수식을 적용하는 회계적 계산 연산 흐름이 일부 결합되어 있습니다.",
      strategy: "자사는 데이터 무결성 보증이라는 특정 목적보다는 실무 기획자가 대시보드 화면상에서 직접 토지 및 건물조서의 보상 단가 시나리오를 임의로 조작하고, 변경된 시나리오에 따른 실시간 분석 결과를 즉각 브라우저에서 인터랙티브하게 확인(Web Dashboard Interaction)할 수 있는 동적 기능성 향상에 포커스를 맞춰 특유의 사용 가치를 제공합니다."
    }
  };

  const similarItems = document.querySelectorAll('.similar-item');
  const detailScrollArea = document.querySelector('.detail-scroll-area');
  
  // 디테일 패널 데이터 바인딩용 요소 식별
  const detailPatentNo = document.getElementById('detail-patent-no');
  const detailRiskBadge = document.getElementById('detail-risk-badge');
  const detailPatentTitle = document.getElementById('detail-patent-title');
  const detailApplicant = document.getElementById('detail-applicant');
  const detailSimilarityVal = document.getElementById('detail-similarity-val');
  const detailGaugeFill = document.getElementById('detail-gauge-fill');
  const detailSummary = document.getElementById('detail-summary');
  const detailSimilarityReason = document.getElementById('detail-similarity-reason');
  const detailStrategy = document.getElementById('detail-strategy');

  similarItems.forEach(item => {
    item.addEventListener('click', () => {
      // 1. 활성화 항목 스타일 교체 (Master 영역 피드백)
      similarItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      // 2. 선택된 특허 ID 추출 및 매핑 데이터 수집
      const patentId = item.getAttribute('data-patent-id');
      const data = similarPatentsData[patentId];

      if (data) {
        // 3. 디테일 콘텐츠 전환 시 부드러운 애니메이션 효과 부여
        detailScrollArea.classList.remove('fade-in');
        void detailScrollArea.offsetWidth; // 브라우저 Reflow 강제 유도

        // 4. 데이터 바인딩 처리
        detailPatentNo.textContent = data.no;
        detailPatentTitle.textContent = data.title;
        detailApplicant.textContent = data.applicant;
        detailSimilarityVal.textContent = data.similarity;
        detailSummary.textContent = data.summary;
        detailSimilarityReason.textContent = data.reason;
        detailStrategy.textContent = data.strategy;

        // 5. 게이지 바 너비 조절 (애니메이션 동반)
        detailGaugeFill.style.width = data.similarity;

        // 6. 위험 등급에 따른 전용 뱃지 스타일 동적 제어
        detailRiskBadge.textContent = `위험도: ${data.risk}`;
        detailRiskBadge.className = 'badge'; // 기본 클래스로 리셋
        detailRiskBadge.classList.add(data.riskClass);

        // 7. 페이드인 애니메이션 활성화
        detailScrollArea.classList.add('fade-in');
      }
    });
  });

});
