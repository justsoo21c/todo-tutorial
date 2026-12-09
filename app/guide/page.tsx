import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "사용법 | todo",
}

const SECTIONS: { title: string; steps: string[] }[] = [
  {
    title: "할 일 추가하기",
    steps: [
      "맨 위 입력칸에 할 일을 적고 Enter를 누릅니다.",
      "빈칸이나 공백만 있는 내용은 추가되지 않습니다.",
      "새 할 일을 추가하면 목록이 '전체' 보기로 바뀝니다.",
    ],
  },
  {
    title: "완료 표시하기",
    steps: [
      "할 일 왼쪽의 체크박스를 누르면 완료로 표시되고 글자에 줄이 그어집니다.",
      "다시 누르면 완료 표시가 풀립니다.",
    ],
  },
  {
    title: "내용 고치기",
    steps: [
      "할 일 글자를 더블클릭하면 수정할 수 있습니다.",
      "Enter를 누르거나 다른 곳을 누르면 저장됩니다.",
      "Esc를 누르면 고치기 전 내용으로 돌아갑니다.",
      "내용을 모두 지우고 저장하면 원래 내용이 그대로 남습니다.",
    ],
  },
  {
    title: "지우기",
    steps: [
      "할 일 오른쪽의 휴지통 버튼을 누르면 그 항목이 지워집니다.",
      "완료한 일이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 나타나 한 번에 지울 수 있습니다.",
    ],
  },
  {
    title: "골라 보기",
    steps: [
      "'전체'는 모든 할 일을 보여 줍니다.",
      "'진행중'은 아직 끝내지 않은 할 일만 보여 줍니다.",
      "'완료'는 끝낸 할 일만 보여 줍니다.",
    ],
  },
  {
    title: "저장",
    steps: [
      "할 일은 지금 쓰는 브라우저에 자동으로 저장되어, 새로고침하거나 다시 열어도 남아 있습니다.",
      "다른 브라우저나 다른 기기에서는 보이지 않습니다.",
    ],
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <div className="flex flex-col gap-2">
        <Button asChild variant="ghost" size="sm" className="-ml-2 self-start">
          <Link href="/">
            <ArrowLeftIcon />할 일로 돌아가기
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
        <p className="text-sm text-muted-foreground">
          오늘의 할 일 앱을 쓰는 방법을 안내합니다.
        </p>
      </div>
      <div className="flex flex-col gap-6">
        {SECTIONS.map(({ title, steps }) => (
          <section key={title} className="flex flex-col gap-2">
            <h2 className="text-lg font-semibold">{title}</h2>
            <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  )
}
