import Link from "next/link"
import { CircleHelpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { TodoApp } from "@/components/todo-app"

export default function Page() {
  return (
    <div className="min-h-svh bg-gradient-to-b from-primary/10 via-background to-background">
      <main className="mx-auto flex w-full max-w-lg flex-col gap-6 px-4 pt-12 pb-16 sm:pt-20">
        <header className="flex items-end justify-between gap-2 px-1">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              Todo
            </p>
            <h1 className="text-3xl font-bold tracking-tight">오늘의 할 일</h1>
          </div>
          <Button asChild variant="ghost" size="sm">
            <Link href="/guide">
              <CircleHelpIcon />
              사용법
            </Link>
          </Button>
        </header>
        <TodoApp />
      </main>
    </div>
  )
}
