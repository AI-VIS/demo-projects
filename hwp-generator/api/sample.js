const handler = require("./generate");

const SAMPLE_DATA = {
  review_entries: [
    {
      entry_id: 9011, batch_id: 4401, category: "물류 처리", attribute_type: "운영 조건",
      issue_summary: "적층 구간에서 정렬 불균형 발생 가능", reference_note: "내부 운영 기준서 38-A",
      current_status: "허용 범위 및 결속 상태 확인 중", impact_index: 4, priority_index: 3,
      composite_index: 12, status_grade: "보통",
      action_notes: "1) 적층 한계치 초과 감지 2) 하부 상태 및 정렬 편차 정기 확인",
      post_action_index: 6, scheduled_date: "2026-01-05", closed_date: "2026-01-05",
      owner_name: "담당자A", sort_no: 0,
    },
    {
      entry_id: 9012, batch_id: 4401, category: "배선 정리", attribute_type: "작업 상태",
      issue_summary: "보조 고정 절차 미준수로 인한 이탈 가능", reference_note: "내부 운영 기준서 38-A",
      current_status: "보조 장비 사용 여부 확인 중", impact_index: 4, priority_index: 3,
      composite_index: 12, status_grade: "보통", action_notes: "1) 고정 장치 사용 여부 점검",
      post_action_index: 6, scheduled_date: "2026-01-05", closed_date: "2026-01-05",
      owner_name: "담당자A", sort_no: 1,
    },
    {
      entry_id: 9013, batch_id: 4401, category: "보관 관리", attribute_type: "작업 상태",
      issue_summary: "절차 누락 시 상단 구간 이탈 가능", reference_note: "내부 운영 기준서 38-A",
      current_status: "점검 항목 적용 여부 확인 중", impact_index: 4, priority_index: 3,
      composite_index: 12, status_grade: "보통", action_notes: "1) 절차 준수 여부 수시 확인",
      post_action_index: 6, scheduled_date: "2026-01-05", closed_date: "2026-01-05",
      owner_name: "담당자A", sort_no: 2,
    },
    {
      entry_id: 9014, batch_id: 4402, category: "전기 설비", attribute_type: "안전 점검",
      issue_summary: "접지 저항값 기준 초과 가능성", reference_note: "내부 운영 기준서 42-B",
      current_status: "측정 장비 교정 확인 중", impact_index: 5, priority_index: 4,
      composite_index: 20, status_grade: "주의",
      action_notes: "1) 접지 저항 재측정 2) 교정 이력 확인",
      post_action_index: 8, scheduled_date: "2026-01-10", closed_date: "2026-01-12",
      owner_name: "담당자B", sort_no: 0,
    },
    {
      entry_id: 9015, batch_id: 4402, category: "소방 설비", attribute_type: "안전 점검",
      issue_summary: "감지기 작동 지연 현상 보고", reference_note: "내부 운영 기준서 42-B",
      current_status: "교체 필요 여부 판단 중", impact_index: 5, priority_index: 4,
      composite_index: 20, status_grade: "주의", action_notes: "1) 감지기 개별 테스트 실시",
      post_action_index: 10, scheduled_date: "2026-01-10", closed_date: "2026-01-13",
      owner_name: "담당자B", sort_no: 1,
    },
  ],
};

module.exports = async function (req, res) {
  // Fake a POST request to reuse the generate handler
  req.method = "POST";
  req.body = SAMPLE_DATA;
  return handler(req, res);
};
