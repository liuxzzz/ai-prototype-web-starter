import { Check, Info, Plus } from 'lucide-react'
import type { PropsWithChildren, ReactNode } from 'react'
import { NotificationDemo } from '@/features/notification-demo'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Checkbox } from '@/shared/ui/checkbox'
import { ConfirmDialog } from '@/shared/ui/confirm-dialog'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog'
import { Input } from '@/shared/ui/input'
import { Label } from '@/shared/ui/label'
import { NoticeBanner } from '@/shared/ui/notice-banner'
import { Pagination } from '@/shared/ui/pagination'
import { RadioGroup, RadioGroupItem } from '@/shared/ui/radio-group'
import { Skeleton } from '@/shared/ui/skeleton'
import { StateView } from '@/shared/ui/state-view'
import { Switch } from '@/shared/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs'
import { Textarea } from '@/shared/ui/textarea'
import { useUiShowcase } from '../model/use-ui-showcase.action'

function ShowcaseSection({
  title,
  description,
  children,
}: PropsWithChildren<{ title: string; description: string }>) {
  return (
    <section className="rounded-xl border bg-card p-4 shadow-sm pad:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-medium text-ink-heading">{title}</h2>
        <p className="mt-1 text-sm text-ink-secondary">{description}</p>
      </div>
      {children}
    </section>
  )
}

function ButtonGallery() {
  return (
    <ShowcaseSection title="按钮与反馈" description="统一胶囊轮廓、品牌色和交互状态。">
      <div className="flex flex-wrap gap-3">
        <Button>
          <Plus data-icon="inline-start" />
          主要操作
        </Button>
        <Button variant="secondary">次要操作</Button>
        <Button variant="outline">描边按钮</Button>
        <Button variant="ghost">幽灵按钮</Button>
        <Button variant="destructive">危险操作</Button>
        <Button loading>处理中</Button>
        <NotificationDemo />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Badge>默认</Badge>
        <Badge variant="secondary">中性</Badge>
        <Badge variant="success">
          <Check />
          成功
        </Badge>
        <Badge variant="warning">提醒</Badge>
        <Badge variant="info">
          <Info />
          信息
        </Badge>
      </div>
    </ShowcaseSection>
  )
}

function FormGallery() {
  return (
    <ShowcaseSection title="表单控件" description="适合直接交给 AI 组合成表单与设置面板。">
      <div className="grid gap-5 pad:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name" required>
            原型名称
          </Label>
          <Input id="name" placeholder="例如：内容工作台" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="scene" optional="选填">
            使用场景
          </Label>
          <Input id="scene" placeholder="请输入场景" />
        </div>
        <div className="space-y-2 pad:col-span-2">
          <Label htmlFor="description">描述</Label>
          <Textarea id="description" placeholder="描述你想验证的产品想法" />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Label className="flex items-center gap-2">
          <Checkbox defaultChecked />
          启用示例数据
        </Label>
        <Label className="flex items-center gap-2">
          <Switch defaultChecked />
          展示引导
        </Label>
        <RadioGroup defaultValue="fast" className="flex items-center gap-4">
          <Label className="flex items-center gap-2">
            <RadioGroupItem value="fast" />
            快速
          </Label>
          <Label className="flex items-center gap-2">
            <RadioGroupItem value="detail" />
            完整
          </Label>
        </RadioGroup>
      </div>
    </ShowcaseSection>
  )
}

function OverlayGallery({
  dialogOpen,
  confirmOpen,
  onDialogOpenChange,
  onConfirmOpenChange,
}: {
  dialogOpen: boolean
  confirmOpen: boolean
  onDialogOpenChange: (open: boolean) => void
  onConfirmOpenChange: (open: boolean) => void
}) {
  return (
    <ShowcaseSection title="弹层" description="Dialog 与确认交互已包含移动端宽度和焦点管理。">
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => onDialogOpenChange(true)}>打开弹窗</Button>
        <Button variant="outline" onClick={() => onConfirmOpenChange(true)}>
          打开确认框
        </Button>
      </div>
      <Dialog open={dialogOpen} onOpenChange={onDialogOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>快速创建</DialogTitle>
            <DialogDescription>这里可以放任意原型内容或表单。</DialogDescription>
          </DialogHeader>
          <NoticeBanner>这是一个可复用的信息提示区域</NoticeBanner>
        </DialogContent>
      </Dialog>
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={onConfirmOpenChange}
        title="确认继续吗？"
        description="这是通用确认组件的预览。"
        onConfirm={() => onConfirmOpenChange(false)}
      />
    </ShowcaseSection>
  )
}

function StateGallery({
  page,
  onPageChange,
}: {
  page: number
  onPageChange: (page: number) => void
}) {
  const tabs: Array<{ value: string; label: string; content: ReactNode }> = [
    {
      value: 'empty',
      label: '空状态',
      content: <StateView type="empty" size="small" description="暂无内容" />,
    },
    {
      value: 'error',
      label: '错误状态',
      content: <StateView type="exception" size="small" description="请稍后重试" />,
    },
    {
      value: 'loading',
      label: '加载状态',
      content: (
        <div className="w-full space-y-3">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      ),
    },
  ]

  return (
    <ShowcaseSection title="数据状态" description="数据视图应显式覆盖加载、空、错误和正常状态。">
      <Tabs defaultValue="empty">
        <TabsList variant="line">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent
            key={tab.value}
            value={tab.value}
            className="grid min-h-52 place-items-center pt-6"
          >
            {tab.content}
          </TabsContent>
        ))}
      </Tabs>
      <Pagination page={page} total={128} pageSize={10} onChange={onPageChange} className="mt-6" />
    </ShowcaseSection>
  )
}

export function UiShowcase() {
  const showcase = useUiShowcase()

  return (
    <div className="grid gap-4 pc:grid-cols-2">
      <ButtonGallery />
      <FormGallery />
      <OverlayGallery
        dialogOpen={showcase.dialogOpen}
        confirmOpen={showcase.confirmOpen}
        onDialogOpenChange={showcase.setDialogOpen}
        onConfirmOpenChange={showcase.setConfirmOpen}
      />
      <StateGallery page={showcase.page} onPageChange={showcase.setPage} />
    </div>
  )
}
