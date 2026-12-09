import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import GuidePage from "@/app/guide/page"
import Page from "@/app/page"

describe("사용법 페이지", () => {
  it("제목과 주요 기능 안내를 보여 준다", () => {
    render(<GuidePage />)
    expect(
      screen.getByRole("heading", { level: 1, name: "사용법" })
    ).toBeInTheDocument()
    for (const name of [
      "할 일 추가하기",
      "완료 표시하기",
      "내용 고치기",
      "지우기",
      "골라 보기",
      "저장",
    ]) {
      expect(
        screen.getByRole("heading", { level: 2, name })
      ).toBeInTheDocument()
    }
  })

  it("메인 화면으로 돌아가는 링크가 있다", () => {
    render(<GuidePage />)
    expect(
      screen.getByRole("link", { name: "할 일로 돌아가기" })
    ).toHaveAttribute("href", "/")
  })

  it("메인 화면에서 사용법 페이지로 가는 링크가 있다", () => {
    render(<Page />)
    expect(screen.getByRole("link", { name: "사용법" })).toHaveAttribute(
      "href",
      "/guide"
    )
  })
})
