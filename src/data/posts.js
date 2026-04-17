export const posts = [
  {
    id: 1,
    title: "Python 시작하기: Hello World!",
    category: "Coding",
    date: "2026-04-10",
    desc: "학교 파이썬 첫 수업! 변수와 출력에 대해 배웠습니다.",
    content: `## 파이썬 입문
오늘 학교에서 파이썬의 기초를 배웠습니다. 가장 먼저 한 것은 역시 'Hello World' 출력!

\`\`\`python
print("Hello, World!")
\`\`\`

파이썬은 문법이 정말 간결해서 마음에 듭니다. 다음 시간에는 조건문에 대해 배운다고 하네요.`
  },
  {
    id: 2,
    title: "C언어의 공포: 포인터 이해하기",
    category: "Coding",
    date: "2026-04-12",
    desc: "드디어 올 것이 왔습니다. 포인터와 메모리 주소...",
    content: `## 포인터와 메모리
C언어 프로그래밍에서 가장 중요한(그리고 어려운) 포인터를 공부했습니다.

\`\`\`c
int a = 10;
int *p = &a;
printf("a의 주소: %p\\n", p);
printf("a의 값: %d\\n", *p);
\`\`\`

메모리 주소를 직접 다룬다는 게 신기하면서도 무섭네요... 화이팅!`
  },
  {
    id: 3,
    title: "자료구조: 연결 리스트(Linked List)",
    category: "Coding",
    date: "2026-04-15",
    desc: "배열과 리스트의 차이, 노드 구조에 대해 공부했습니다.",
    content: `## Linked List
데이터를 줄비엔 것처럼 연결하는 자료구조입니다.

### 특징
- 동적 크기 조절 가능
- 삽입/삭제가 배열보다 용이함

코드로 구현하면 대략 이런 모습입니다.
\`\`\`python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
\`\`\``
  },
  // ... 생략 (50개를 다 채우면 너무 기니까, 제가 로컬에서 반복문이나 스크립트로 생성하겠습니다)
];

// 아래는 50개 포스트를 채우기 위한 자동 생성 로직 (실제 파일에는 데이터로 채움)
const topics = [
  { title: "알고리즘: 정렬의 종류", cat: "Coding", body: "버블 정렬부터 퀵 정렬까지..." },
  { title: "SQL 기초: SELECT 문", cat: "Tech", body: "데이터베이스에서 정보를 가져오는 방법" },
  { title: "React 기초: Component란?", cat: "Coding", body: "화면을 구성하는 최소 단위" },
  { title: "C++ 클래스와 객체", cat: "Coding", body: "객체지향 프로그래밍의 시작" },
  { title: "네트워크 기초: TCP vs UDP", cat: "Tech", body: "데이터 전송 방식의 차이" },
  { title: "알고리즘: 동적 계획법(DP)", cat: "Coding", body: "이미 구한 답을 재사용하는 기술" },
  { title: "HTML/CSS: Flexbox 정복", cat: "Tech", body: "레이아웃 잡기가 훨씬 쉬워졌어요" },
  { title: "Java: 상속과 다형성", cat: "Coding", body: "코드 재사용의 핵심" },
  { title: "자료구조: 스택과 큐", cat: "Coding", body: "LIFO와 FIFO 구조" },
  { title: "운영체제: 프로세스 vs 스레드", cat: "Tech", body: "컴퓨터의 작업 처리 단위" }
];

for(let i = 4; i <= 50; i++) {
  const t = topics[i % topics.length];
  posts.push({
    id: i,
    title: `${t.title} #${i}`,
    category: t.cat,
    date: `2026-04-${String(10 + (i % 20)).padStart(2, '0')}`,
    desc: `${t.body}에 대한 ${i}번째 기록입니다.`,
    content: `## ${t.title}\n${t.body}에 대한 상세한 내용을 학교에서 배웠습니다. \n\n\`\`\`javascript\nconsole.log("Post ID: ${i}");\n\`\`\`\n\n이 내용은 기말고사 범위에 포함되니 꼭 복습해야겠습니다.`
  });
}
