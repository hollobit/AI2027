# AI 2027 전망 MCP

**쓰고 있는 AI에 주소 하나만 넣으면 2027년 AI 전망 1,239건을 대화로 찾아볼 수 있습니다.** 전망마다 확률, 근거와 반대 근거, 출처, 판정 기준이 함께 나옵니다. 무료이며 설치, 로그인, 인증키가 없습니다.

[English](README-EN.md) · [단추로 연결하는 안내 페이지](https://hollobit.github.io/AI2027/mcp/) · 기준일 2027-01-02

[![Claude에 추가](https://img.shields.io/badge/Claude에_추가-000000?style=for-the-badge&logo=claude)](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=AI%202027%20%EC%A0%84%EB%A7%9D&connectorUrl=https%3A%2F%2Fwjpiywycwydaemwfbfzx.supabase.co%2Ffunctions%2Fv1%2Fmcp) [![Cursor에 추가](https://img.shields.io/badge/Cursor에_추가-000000?style=for-the-badge&logo=cursor)](https://cursor.com/en/install-mcp?name=ai2027&config=eyJ1cmwiOiJodHRwczovL3dqcGl5d3ljd3lkYWVtd2ZiZnp4LnN1cGFiYXNlLmNvL2Z1bmN0aW9ucy92MS9tY3AifQ%3D%3D) [![VS Code에 추가](https://img.shields.io/badge/VS_Code에_추가-000000?style=for-the-badge)](https://insiders.vscode.dev/redirect/mcp/install?name=ai2027&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwjpiywycwydaemwfbfzx.supabase.co%2Ffunctions%2Fv1%2Fmcp%22%7D)

연결 주소입니다.

```
https://wjpiywycwydaemwfbfzx.supabase.co/functions/v1/mcp
```

## 연결하기

| 쓰는 앱 | 방법 |
|---|---|
| Claude (웹·데스크톱·모바일) | [Claude에 추가](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=AI%202027%20%EC%A0%84%EB%A7%9D&connectorUrl=https%3A%2F%2Fwjpiywycwydaemwfbfzx.supabase.co%2Ffunctions%2Fv1%2Fmcp)를 누르고 열린 창에서 ‘Add’ |
| ChatGPT | [아래 네 단계](#chatgpt) |
| Cursor, VS Code | 위 단추를 누르고 앱에서 설치 확인 |
| Claude Code, Codex, Gemini CLI | [명령 한 줄](#명령-한-줄로-연결) |
| 그 밖의 앱 | [설정 파일](#설정-파일로-연결) |
| 연결이 안 되는 앱 | [파일로 쓰기](#연결하지-않고-쓰기) |

### Claude

1. [Claude에 추가](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=AI%202027%20%EC%A0%84%EB%A7%9D&connectorUrl=https%3A%2F%2Fwjpiywycwydaemwfbfzx.supabase.co%2Ffunctions%2Fv1%2Fmcp)를 누릅니다. 이름과 주소가 채워진 창이 열립니다.
2. 주소가 위와 같은지 보고 ‘Add’를 누릅니다.
3. 대화창 왼쪽 아래 ‘+’의 ‘Connectors’에서 켠 뒤 질문합니다.

웹에서 한 번 추가하면 같은 계정의 데스크톱과 모바일 앱에서도 쓸 수 있습니다. 무료 요금제는 커스텀 커넥터를 1개까지 쓸 수 있고, 회사·학교 계정은 관리자가 먼저 추가해야 합니다.

### ChatGPT

1. 웹에서 [플러그인 페이지](https://chatgpt.com/plugins)를 엽니다.
2. 더하기 단추와 ‘Add custom MCP server’를 누릅니다.
3. 이름에 `AI 2027 전망`, ‘Server URL’에 연결 주소를 넣고 인증은 ‘No authentication’을 고릅니다.
4. ‘Create as a plugin’을 누르고, 만들어진 플러그인을 설치한 뒤 질문합니다.

요금제나 회사 설정에 따라 이 메뉴가 보이지 않을 수 있습니다. 그때는 [파일로 쓰기](#연결하지-않고-쓰기)를 이용하세요.

### 명령 한 줄로 연결

**Claude Code**

```bash
claude mcp add --scope user --transport http ai2027 https://wjpiywycwydaemwfbfzx.supabase.co/functions/v1/mcp
```

**Codex**

```bash
codex mcp add ai2027 --url https://wjpiywycwydaemwfbfzx.supabase.co/functions/v1/mcp
```

**Gemini CLI**

```bash
gemini mcp add --scope user --transport http ai2027 https://wjpiywycwydaemwfbfzx.supabase.co/functions/v1/mcp
```

### 설정 파일로 연결

원격 MCP(Streamable HTTP)를 지원하는 앱이면 설정 파일에 다음을 넣습니다. 이미 다른 서버가 있으면 `"ai2027"` 부분만 더합니다. 앱에 따라 `url` 대신 `serverUrl`이나 `httpUrl`을 씁니다.

```json
{
  "mcpServers": {
    "ai2027": {
      "url": "https://wjpiywycwydaemwfbfzx.supabase.co/functions/v1/mcp"
    }
  }
}
```

## 이렇게 물어보세요

- 2027년 일자리에 영향을 줄 AI 전망을 확률이 높은 순서로 정리해 줘
- 한국 반도체 수출 전망과 반대 근거를 출처와 함께 알려 줘
- 보고서와 AI 모델들의 예상이 가장 크게 갈리는 전망은 뭐야?
- 새해 들어 확률이 바뀐 전망을 보여 줘
- AI 거품이 꺼지면 한국 반도체와 일자리에 어떤 일이 생길까? 원인과 결과를 이어서 설명해 줘
- 한국 반도체 수출 전망이 빗나가면 다른 전망은 얼마나 달라져?
- 우리 회사는 자동차 부품 업체야. 2027년 AI 전망으로 영향 분석을 해 줘
- 반도체 수출 전망의 반론을 검토해 줘. 근거 원문 링크도 함께
- 청년 고용과 AI를 주제로 한 쪽짜리 정책 브리핑을 써 줘
- 학교 선생님에게 필요한 2027년 AI 전망 5개를 골라 쉽게 설명해 줘

첫 질문을 하면 이런 전망을 찾을 수 있습니다(기준일 2027-01-02).

> - 청년·신입 채용 절벽의 구조화: 22–25세 격차 20% 초과, 한국 청년 취업자 감소 50개월 초과 가능. 사무·SW·마케팅·고객지원 신입 공고 급감: **80%** · [F27-13-001](https://hollobit.github.io/AI2027/forecasts/F27-13-001.html)
> - 'AI 감원' 명분화 논쟁: 발표와 실측의 괴리. 감원 사유 공시 의무화 요구 확산: **78%** · [F27-13-002](https://hollobit.github.io/AI2027/forecasts/F27-13-002.html)
> - 인사: AI 명분의 구조조정 발표는 늘지만, 실제로는 초급 채용 동결과 자연감소 미충원이 주류. 감원 후 인력을 다시 들이는 사례도 반복됨: **70%** · [F27-08-006](https://hollobit.github.io/AI2027/forecasts/F27-08-006.html)

## 도구 17개

AI가 질문에 맞춰 골라 쓰므로 외울 필요는 없습니다. 모두 읽기 전용입니다.

| 도구 | 하는 일 |
|---|---|
| `search_forecasts` | 낱말, 분야, 확률로 전망 찾기 |
| `get_forecast` | 전망의 근거, 반대 근거, 출처, 판정 기준 보기(한 번에 10건까지) |
| `summarize_forecasts` | 분야나 주제의 건수, 확률 분포, 가장 불확실한 전망 등 요약 통계 보기 |
| `compare_forecasts` | 전망 2~10건을 표로 비교하고 같은 출처·같은 사건 확인하기 |
| `list_sources` | 주제, 분야, 기관별로 출처·참고자료의 원문 링크 모아 보기 |
| `list_deadlines` | 맞았는지 가릴 날짜와 확인할 곳 보기 |
| `list_event_groups` | 같은 사건을 다룬 전망 묶음 보기 |
| `analysis_template` | 영향 분석, 반론 검토, 정책 브리핑, 분기별 신호표의 작성 순서 받기 |
| `deep_context` | 원인·결과·가정을 묻는 질문의 심층 분석 자료 받기(GraphRAG) |
| `find_links` | 전망 하나의 원인과 결과 찾기 |
| `find_path` | 한 일이 다른 일로 이어지는 길 찾기 |
| `simulate` | 어떤 일이 일어난다고 가정하면 다른 전망이 얼마나 달라지는지 계산하기 |
| `list_drivers` | 여러 전망을 함께 움직이는 큰 흐름 40개 보기 |
| `check_answer` | AI가 쓴 답의 전망 번호와 확률이 맞는지 검사하기 |
| `compare_with_panel` | 보고서와 AI 패널의 예상이 갈리는 전망 보기 |
| `list_changes` | 확률이 바뀐 이력과 기록된 이유 보기 |
| `about` | 자료 소개와 분야 목록 |

분석 양식 네 가지(영향 분석, 반론 검토, 정책 브리핑, 분기별 신호표)는 ‘프롬프트’로도 들어 있습니다. 앱에 따라 대화창 메뉴에서 고를 수 있고, 메뉴가 없어도 위 예시처럼 말로 부탁하면 됩니다.

## 연결하지 않고 쓰기

[전망 목록(CSV)](https://hollobit.github.io/AI2027/mcp/forecasts.csv)을 내려받아 AI 대화창에 첨부하고, 아래 문장 뒤에 질문을 적으세요.

```
첨부한 파일은 'AI 2027 전망'의 전망 목록이야. 이 파일을 근거로 답하고, 전망마다 번호와 확률, 기준일, 주소를 함께 적어 줘. 파일에 없는 내용은 없다고 말해 줘. 질문: 
```

프로그램에서 쓰려면 판정 기준과 변경 이력까지 든 [forecasts.json](https://hollobit.github.io/AI2027/mcp/forecasts.json)과 전망 사이의 관계가 든 [links.json](https://hollobit.github.io/AI2027/mcp/links.json)이 있습니다.

## 자주 묻는 질문

**돈이나 가입이 필요한가요?**
아니요. 심층 분석까지 무료이고 로그인이나 인증키가 없습니다. 쓰는 AI 앱의 요금제 조건은 따로 적용됩니다.

**연결했는데 전망을 찾지 않아요.**
질문 앞에 ‘AI 2027 전망에서 찾아서’라고 적어 보세요. 대화창의 커넥터나 플러그인 목록에서 켜져 있는지도 확인하세요.

**사용해도 되는지 묻는 창이 떠요.**
AI가 전망을 찾기 전에 묻는 정상 절차입니다. 도구는 모두 읽기만 하며 파일이나 계정을 바꾸지 않습니다.

**‘너무 많은 요청’ 안내가 나와요.**
같은 인터넷 주소에서 1분에 600번 넘게 부르면 잠시 막힙니다. 1분 뒤에 다시 하세요.

**내 질문이 저장되나요?**
서버는 대화 전체를 받지 않습니다. AI가 보내는 검색어, 심층 분석을 할 때의 질문 문장, 검사를 맡긴 답의 글만 전달되며 이 서버는 그것을 따로 저장하지 않습니다. 접속 기록은 서버 운영사(Supabase)의 정책을 따릅니다.

**출처 링크도 받을 수 있나요?**
네. 전망마다 근거와 반대 근거의 원문 링크가 있습니다. ‘출처 링크도 함께’라고 적거나, 주제나 기관 이름을 대고 출처를 모아 달라고 하세요. 유료 자료는 링크를 열어도 전문이 보이지 않을 수 있습니다.

**분석은 누가 하나요?**
연결한 AI가 합니다. 이 서버는 자료와 통계, 관계 계산, 분석 순서만 주므로 같은 질문도 쓰는 AI에 따라 답이 다를 수 있습니다.

**‘하면 얼마나 달라지나’의 숫자는 무엇인가요?**
전망 사이의 관계로 계산한 모형 추정이며 보고서의 확률이 아닙니다. 관계는 대부분 AI 모델 두 개가 같은 방향으로 답한 것만 모은 것입니다. 정확한 수치보다 어느 전망이 어느 쪽으로 움직이는지를 보는 데 쓰세요.

**답을 그대로 믿어도 되나요?**
확률은 저자의 추정이며 확정된 사실이나 투자 권유가 아닙니다. AI가 잘못 옮길 수도 있으니 답에 나온 전망 번호의 페이지에서 확인하세요.

## 이용 조건

자료는 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ko)입니다. 출처를 적고, 비영리로, 같은 조건으로 나눠 주세요. 전체 전망은 [AI 2027 전망 대시보드](https://hollobit.github.io/AI2027/)에서 볼 수 있습니다.
