# 통합 브릿지 v0.0.10 인수인계

## 확인 환경

- 확장 소스 커밋 `55dc0edac82301b43d974b628510439f3796a488`
- MakeCode PXT 패키지 버전 `0.0.26`
- Minecraft Education for macOS `1.26.32` · 앱 빌드 `1.26.32.0`
- 실게임 검증은 별도 로컬 월드에서 진행했다. 아래 입력은 테스트 프로젝트 또는 채팅에서 브릿지에 보낸 명령이다.

| 별도 전달 파일 | 활성 팩과 월드 조건 | SHA-256 |
| --- | --- | --- |
| `CBXBridgeScopedQueries.mcpack` | **CBX Runtime Unified DEV** v0.0.10 · `@minecraft/server 2.8.0` · Beta APIs 실험이 필요 없는 안정판 | `ebc0686bd43fa7231ab3ffa2a3604b5f12ccd2745f4f150f5a76c4403dbd6575` |
| `CBXBridgeScopedQueriesBeta.mcpack` | **CBX Runtime Unified DEV (Beta APIs)** v0.0.10 · `@minecraft/server 2.9.0-beta` · Beta APIs 실험이 켜진 월드 필요 | `e1f247e8b61d2e7b7e931c6bfa585b821d1ac6e5bd50904e74b33e7e4199a92d` |

월드마다 통합 브릿지 팩 하나만 활성화한다. 검증 월드 사본은 팩을 구별하기 위해 별도 UUID를 사용했다.

## 기존 검증 결과

| 환경 | 테스트 입력 | 관찰 결과 |
| --- | --- | --- |
| 연결된 MakeCode 프로젝트 및 별도 브라우저 검증본 | 원블록과 C자형 `EXECUTE`를 JavaScript → 블록 → JavaScript로 변환 | 두 형태가 표시됐고 선택자·조건·내부 명령이 보존됐다. 연결 프로젝트 원본 코드를 복원했다. |
| 실행 브릿지 초기 검증 월드 | `xfirst`, `xshape`, `xflow`, `xerror` | 첫 단독 실행과 C자형은 `DONE`. 거짓 조건 뒤 중첩 실행과 `say`는 순서대로 실행되고 `ZERO_RESULT`를 표시했다. 구문 오류는 2번 줄에서 중단됐다. |
| 조회 브릿지 v0.0.9 검증 월드 | `qread`, `qtest`, `qtime` | 접속자·`keepInventory=false`·가상 점수 `0`·태그·카메라 권한을 읽었다. `TESTFOR` 일치·불일치와 `TESTFORBLOCK`·`TESTFORBLOCKS` 일치가 표시됐다. 시간 세 종류와 조회 뒤 명령의 실행을 확인했다. |
| v0.0.10 안정판 검증 월드 | `scopecheck`의 `execute as @e[tag=cbx_scope_test] at @s run tag @s list`, 두 위치의 `testforblock ~ ~ ~ air` | 갑옷 거치대의 태그가 표시됐고 좌표에 따라 블록 결과가 달라졌다. 거짓 조건의 규칙 조회는 건너뛰고 마지막 `say`가 실행됐다. |
| v0.0.10 안정판 검증 월드 | `/weather rain 1000` → `wread` → 저장 및 재접속 → `wrestart` | 관측된 비를 표시했다. 재접속 직후에는 마지막 저장 관측값 `Rain`으로 표시했고 후속 명령이 실행됐다. |
| v0.0.10 최종 베타 검증 월드 | `execute in nether run weather query` → `packstack server verbose exclude-vanilla` → `say CBX_FINAL_CONTINUED` | 첫 날씨 변화 전 `Clear`, 테스트 월드의 팩 11개, 마지막 `say`를 확인했다. 팩 상세 목록은 채팅 명령을 안내하고 `READBACK_UNAVAILABLE` 상태로 마쳤다. |

회귀 검사 실행 결과는 이전 작업의 기록이다. `tests/SESSION_COMMANDS_REGRESSION.cjs`, `tests/dev/chunk_functionfile_runtime_mock.cjs`, 기존 조회 전송 회귀 검사 5종을 통과했다. 이번 배포 작업에서는 새 QA를 실행하지 않았다.

## 합동 QA에 남길 항목

- 다른 작업과 합친 뒤, 기존 GitHub 연결 MakeCode 프로젝트에서 배포할 커밋과 행동팩 버전을 기록하고 대표 단독·중첩·순서 실행을 확인한다.
- 안정판의 첫 관측 전 날씨 조회는 저장 관측값 또는 조회 안내를 표시한다. 베타판은 Beta APIs가 켜진 환경에서 초기값을 직접 읽는다.
- `PACKSTACK`의 개수는 Script API 반환값이다. 팩 이름·UUID·버전은 게임 채팅에서 같은 옵션의 `/packstack`으로 확인한다.
