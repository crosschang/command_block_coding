
> 이 페이지를 [https://crosschang.github.io/command_block_coding/](https://crosschang.github.io/command_block_coding/)으로 열기

## 확장으로 사용

이 저장소는 MakeCode에서 **확장**으로 추가될 수 있습니다.

* [https://minecraft.makecode.com/](https://minecraft.makecode.com/) 열기
* **새로운 프로젝트**에서 클릭
* 톱니바퀴 모양 메뉴에서 **확장**을 클릭합니다
* **https://github.com/crosschang/command_block_coding**으로 검색하고 가져오기

## 인게임 Preview 실행 계층

현재 수업용 설치와 실습은 [교사용 수업 안내](docs/CBX_CLASSROOM_COMMAND_BLOCK_GUIDE_KO.md), 최근 검증 내역과 개발 재개 순서는 [QA 인수인계](docs/CBX_RUNTIME_QA_HANDOFF_KO.md)에 정리했습니다.

현재 개발 소스의 기본 Preview는 별도 제공하는 **CBX Runtime Unified DEV** 행동팩을 사용합니다. 명령 작성에 브릿지·조회·ACK 설정 블록은 필요하지 않습니다. 기존 분리 팩의 교체 및 검증 범위는 [통합팩·블록 정리 안내](docs/UNIFIED_RUNTIME_AND_BLOCK_SURFACE_KO.md)를 확인하세요. 행동팩은 이 저장소에 포함하지 않습니다.

분할 전송·단계별 ON 처리와 기존 12명령/1,400자 제한 해제를 통합했습니다. 새 행동팩 **0.0.6** 및 실제 FunctionFile 시험 순서는 [통합·검증 안내](docs/CHUNK_FUNCTIONFILE_INTEGRATION_2026-11-14_KO.md)를 참고하세요. 새 통합본의 실게임 검증은 진행 전입니다.

### NPC 대화 언어 선택

**RESOURCE OUTPUT**의 **NPC 대화 열기**에서 장면 ID를 입력하고 한국어 또는 영어를 선택합니다. 행동팩에 추가한 언어는 텍스트 블록으로 `ja_JP`와 같은 코드를 입력할 수 있습니다.

실제 NPC 창은 설치한 **CBX Runtime Unified DEV 0.0.12** 행동팩의 장면과 번역을 표시합니다. 이 팩의 시험 장면은 [MakeCode 예제](tests/NPC_DIALOGUE_LANGUAGE_MAIN.ts)를 붙여넣고 NPC 가까이에서 `npcscene 1` 또는 `npcscene 2`로 확인할 수 있습니다.

MakeCode에서 작성한 장면과 번역을 배포용 행동팩에 포함하는 작업은 이후 `.mcfunction` 변환·내보내기 단계에서 다룰 예정입니다.

## 현재 개발 기준

2026-11-15 사용자 지시에 따라 분할 전송·FunctionFile·단계별 ON 통합 시점의 런타임으로 복원했습니다. 시작 지연 최적화 및 StartupProbe 실험은 보류하고 기존 기록을 보존합니다. 현재 적용 범위와 검증은 [개발 기준 복원 기록](docs/DEVELOPMENT_BASELINE_RESTORED_2026-11-15_KO.md)을 확인하세요. PXT 버전은 MakeCode에서 관리하며 이번 복원에서는 변경하지 않습니다.

## 이 프로젝트 편집

MakeCode에서 이 저장소를 편집합니다.

* [https://minecraft.makecode.com/](https://minecraft.makecode.com/) 열기
* **가져오기**를 클릭한 다음 **가져오기 URL**를 클릭합니다
* **https://github.com/crosschang/command_block_coding**를 붙여넣고 가져오기를 클릭하세요.

#### 메타데이터(검색, 렌더링에 사용)

* for PXT/minecraft
<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
