# CBX 4차 마무리 — 안내 문구 수정 최소 QA

> **2026-12-30 후속 결정: 사용자 승인으로 이 화면 재확인은 생략(NOT_RUN / WAIVED).** 아래는 당시 작성한 시험 절차의 보존본으로, 현재 실행 요청이 아니다. 수정 후 정적 검사 및 종전 실게임 증거는 통합 QA 원장 §14~15 참고. 실제 화면 재시험 PASS로 기록하지 않는다.

2026-12-30 KST. 기존 실게임 결과 `597aba0`, 최종 보완 QA `f9c3586`에서 이미 통과한 기능과 현지화를 반복하지 않는다. 대상은 이 문서가 포함된 수정 커밋이다. PXT 0.0.49(사용자 버전 관리), 기존 행동팩 0.0.28 유지. 새 팩/월드/프로젝트 생성 및 초기화 금지. 기존 CBX QA, UsedThis만 사용한다. 같은 프로젝트에서 실제 최신 수정 소스가 반영되었는지 확인한다. 버전이 같아도 로드 SHA/반영 여부가 명확하지 않으면 BLOCKED로 기록하고 사용자 업데이트를 기다린다.

## 1. 일반 PACKSTACK 도움말

KO/EN/JA 편집기에서 일반 COMMAND > 서버·관리 > PACKSTACK의 마우스 오버 도움말을 읽는다. RUN PACKSTACK과 혼동하지 않는다.

- 실제 팩 수나 목록의 확인이 아니라 제한된 개수/실행 결과를 표시할 수 있음을 안내하는지.
- 실제 목록은 게임 채팅, 이름·UUID·버전은 상세 명령을 안내하는지.
- 신규 RUN PACKSTACK의 기존 정상 도움말을 유지하는지(대표 1개 언어만 확인해도 됨).

조회 명령 실행 불필요. 카테고리/편집기 접근 제약으로 실제 확인할 수 없는 경우 미확인으로 기록한다.

## 2. 루트 EXECUTE 오류 안내

기존 Preview 언어 설정을 기록한다(미확인 시 기존 설정을 보존하도록 사용자 확인). 편집기 언어 변경만으로 Preview 언어가 바뀐다고 가정하지 않는다. 기존 `Preview.setNoticeLanguage(MCFunctionNotice.Language.Korean/English/Japanese)` 설정 또는 해당 PREVIEW 블록을 사용한다. 함수 정의 내부에 설정을 넣지 않는다.

이미 통과한 I07(잘못된 PACKSTACK type)을 각 언어 한 번씩 재사용한다. 기존 코드 보존 후 독립 시험 이벤트에서 아래 원블록을 실행한다.

```typescript
player.onChat("cbxph4noticecheck", function () {
    let target = MCFunctionFields.targetSelector(
        MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
    ExecuteOne.execute(
        Command.executeTargetContext(Command.ExecuteTargetContextMode.As,
            target, Command.executeEnd()),
        MCFunctionExecuteRun.packStack(<MCFunctionAST.PackStackType>99))
})
```

- KO: `ERROR [EXECUTE_VALIDATION] EXECUTE 정의가 잘못되어 RUN 실행을 차단했습니다.`
- EN: `ERROR [EXECUTE_VALIDATION] Invalid EXECUTE definition; RUN blocked.`
- JA: `ERROR [EXECUTE_VALIDATION] EXECUTE の定義が無効なため、RUN の実行を中止しました。`

코드와 문구, 새 요청 ID/CHUNK_BEGIN/CHUNK_ACCEPT 미발생을 확인한다. 타입 검사 단계의 차단은 별도로 기록하며, 실제 화면에 표시되지 않으면 PASS로 작성하지 않는다. 기존 `EXECUTE_CYCLE`의 세 언어와 차단 동작은 소스 기반 회귀로 검증했으므로 고의 순환 구조를 실게임에서 재실행하지 않는다. SCHEDULE 예약 추가·취소, TICKINGAREA remove_all은 다시 실행하지 않는다. 실제 명령 전송이 발견되면 중단하고 기록한다.

## 3. 원복 및 결과

편집기 언어(사용자 한국어), Preview 언어, 진단 설정과 UsedThis 원본 코드를 복원한다. 기존 월드/프로젝트 상태 변경 여부를 기록. 결과 표: ID / 언어 / 실제 도움말·오류 문구 / 새 요청 여부 / PASS·MIXED·FAIL·BLOCKED·NOT_RUN / 원복. 별도 QA 보관소에 `EXECUTE_RUN_PHASE4_NOTICE_FIX_QA_RESULT_KO.md`로 결과를 기록하고 커밋 SHA 공유. Extension 소스·PXT 버전·행동팩은 임의 수정하지 않는다.
