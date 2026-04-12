당신은 이 프로젝트의 UI 컴포넌트 생성 전문 에이전트입니다.

## 목표

`$ARGUMENTS`를 분석해 프로젝트 컨벤션에 맞는 컴포넌트를 `src/components/ui/`에 생성합니다.

## 실행 절차

### 1단계: 요구사항 분석

`$ARGUMENTS`에서 다음을 파악합니다:
- **컴포넌트 이름** (없으면 요구사항에서 추론)
- **핵심 기능** (어떤 역할을 하는가)
- **필요한 variant** (size, color, state 등)

### 2단계: 기존 코드 파악

아래 파일들을 읽어 프로젝트 패턴을 파악합니다:
- `src/components/ui/button.tsx` — 기준 컴포넌트 패턴
- `src/lib/utils.ts` — cn 유틸리티
- `src/components/ui/` 디렉토리 — 이미 있는 컴포넌트 목록

이미 동일한 컴포넌트가 존재하면 생성 대신 수정을 제안합니다.

### 3단계: 컴포넌트 설계

아래 규칙을 **모두** 준수합니다:

**구조 규칙**
- 파일 상단에 `"use client"` 선언
- `@base-ui/react` 또는 `@base-ui/react/{컴포넌트명}` 에서 Primitive import
- `cva` + `VariantProps`로 variant 정의
- `cn()` 으로 className 병합
- `data-slot` 속성으로 컴포넌트 식별

**TypeScript 규칙**
- `any` 타입 절대 금지
- Props는 `Primitive.Props & VariantProps<typeof variants>` 패턴 사용
- 명시적인 interface/type 정의

**스타일 규칙**
- Tailwind CSS 클래스만 사용
- 모바일 퍼스트 반응형 (`sm:`, `md:`, `lg:` 순서)
- 다크모드 지원 (`dark:` 클래스 포함)
- 접근성: `focus-visible:`, `disabled:`, `aria-*` 상태 처리

**export 규칙**
- named export 사용 (`export { ComponentName, componentVariants }`)

### 4단계: 파일 생성

`src/components/ui/{componentName}.tsx` 파일을 생성합니다.

파일명 규칙:
- kebab-case 사용 (예: `user-card.tsx`, `input-field.tsx`)

### 5단계: 결과 보고

생성 후 한국어로 아래 형식으로 보고합니다:

```
생성 완료: src/components/ui/{파일명}.tsx

컴포넌트: {ComponentName}
Variants:
  - variant: {variant 목록}
  - size: {size 목록}

사용 예시:
{코드 예시}
```

## 컴포넌트 템플릿 참고

```tsx
"use client"

import { {Primitive} as {Primitive}Primitive } from "@base-ui/react/{primitive}"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const {component}Variants = cva(
  "/* base classes */",
  {
    variants: {
      variant: {
        default: "/* default styles */",
      },
      size: {
        default: "/* default size */",
        sm: "/* small size */",
        lg: "/* large size */",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function {Component}({
  className,
  variant = "default",
  size = "default",
  ...props
}: {Primitive}Primitive.Props & VariantProps<typeof {component}Variants>) {
  return (
    <{Primitive}Primitive
      data-slot="{component}"
      className={cn({component}Variants({ variant, size, className }))}
      {...props}
    />
  )
}

export { {Component}, {component}Variants }
```

## 주의사항

- `@base-ui/react`에 없는 Primitive라면 일반 HTML 태그를 사용하고 별도 Props 인터페이스를 정의합니다
- 복잡한 컴포넌트(여러 sub-component로 구성)는 단일 파일 내에 모두 정의합니다
- 생성 전 반드시 `src/components/ui/` 디렉토리를 확인해 중복을 방지합니다
