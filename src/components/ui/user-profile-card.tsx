"use client"

import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const profileCardVariants = cva(
  "flex rounded-xl border border-border bg-card text-card-foreground transition-colors",
  {
    variants: {
      variant: {
        default: "flex-col items-center gap-4 p-6 text-center sm:gap-5 sm:p-8",
        compact: "flex-row items-center gap-3 p-3 sm:gap-4 sm:p-4",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const avatarVariants = cva(
  "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted font-semibold text-muted-foreground",
  {
    variants: {
      variant: {
        default: "size-20 text-2xl sm:size-24 sm:text-3xl",
        compact: "size-10 text-sm sm:size-12 sm:text-base",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const roleBadgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        default:
          "border-primary/20 bg-primary/10 text-primary dark:border-primary/30 dark:bg-primary/20 dark:text-primary",
        compact:
          "border-primary/20 bg-primary/10 text-primary dark:border-primary/30 dark:bg-primary/20 dark:text-primary",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

interface UserProfileCardProps extends VariantProps<typeof profileCardVariants> {
  name: string
  email: string
  role?: string
  avatarUrl?: string
  className?: string
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

function UserProfileCard({
  name,
  email,
  role,
  avatarUrl,
  variant = "default",
  className,
}: UserProfileCardProps) {
  const isCompact = variant === "compact"

  return (
    <div
      data-slot="user-profile-card"
      className={cn(profileCardVariants({ variant, className }))}
    >
      {/* 아바타 */}
      <div
        data-slot="user-profile-card-avatar"
        className={cn(avatarVariants({ variant }))}
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={`${name} 프로필 이미지`}
            className="size-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{getInitials(name)}</span>
        )}
      </div>

      {/* 정보 영역 */}
      <div
        data-slot="user-profile-card-info"
        className={cn(
          "min-w-0 flex-1",
          isCompact ? "flex flex-col gap-0.5" : "flex flex-col items-center gap-1"
        )}
      >
        <p
          data-slot="user-profile-card-name"
          className={cn(
            "truncate font-semibold text-foreground",
            isCompact ? "text-sm sm:text-base" : "text-lg sm:text-xl"
          )}
        >
          {name}
        </p>
        <p
          data-slot="user-profile-card-email"
          className={cn(
            "truncate text-muted-foreground",
            isCompact ? "text-xs sm:text-sm" : "text-sm"
          )}
        >
          {email}
        </p>
        {role && (
          <div className={cn(isCompact ? "mt-1" : "mt-2")}>
            <span className={cn(roleBadgeVariants({ variant }))}>{role}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export { UserProfileCard, profileCardVariants }
