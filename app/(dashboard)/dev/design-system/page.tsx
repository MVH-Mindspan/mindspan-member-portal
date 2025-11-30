"use client"

import { useState } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Spinner } from "@/components/ui/spinner"
import { Kbd } from "@/components/ui/kbd"
import { AlertCircle, CheckCircle2, ChevronDown, Info, Terminal, AlertTriangle, Copy, Check } from "lucide-react"

export default function DesignSystemPage() {
  const [progress, setProgress] = useState(45)
  const [sliderValue, setSliderValue] = useState([50])
  const [copied, setCopied] = useState<string | null>(null)

  const copyColor = (color: string) => {
    navigator.clipboard.writeText(color)
    setCopied(color)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="space-y-12 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-brand-primary">Design System</h1>
        <p className="text-muted-foreground mt-2">
          A comprehensive overview of all UI components and design tokens used in the Mindspan portal.
        </p>
        <Badge variant="outline" className="mt-2">
          Dev Only
        </Badge>
      </div>

      {/* Color Palette */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Color Palette</h2>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-3">Brand Colors</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { name: "brand-primary", class: "bg-brand-primary", value: "#083630" },
                { name: "brand-primary-light", class: "bg-brand-primary-light", value: "#1f514a" },
                { name: "brand-secondary", class: "bg-brand-secondary", value: "#fb4d17" },
                { name: "brand-gray", class: "bg-brand-gray", value: "#787878" },
                { name: "brand-light-gray", class: "bg-brand-light-gray", value: "#fafafa" },
                { name: "brand-neutral-light", class: "bg-brand-neutral-light", value: "#dad6c9" },
              ].map((color) => (
                <button key={color.name} onClick={() => copyColor(color.value)} className="group text-left">
                  <div
                    className={`${color.class} h-16 rounded-lg border shadow-sm group-hover:scale-105 transition-transform flex items-center justify-center`}
                  >
                    {copied === color.value ? (
                      <Check className="h-5 w-5 text-white" />
                    ) : (
                      <Copy className="h-4 w-4 text-white/60 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </div>
                  <p className="text-xs font-medium mt-2">{color.name}</p>
                  <p className="text-xs text-muted-foreground">{color.value}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-3">Semantic Colors</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { name: "background", class: "bg-background border", value: "hsl(30 15% 98%)" },
                { name: "foreground", class: "bg-foreground", value: "hsl(0 0% 9%)" },
                { name: "primary", class: "bg-primary", value: "hsl(25 95% 53%)" },
                { name: "secondary", class: "bg-secondary border", value: "hsl(30 15% 96%)" },
                { name: "muted", class: "bg-muted", value: "hsl(30 10% 94%)" },
                { name: "accent", class: "bg-accent", value: "hsl(142 40% 45%)" },
                { name: "destructive", class: "bg-destructive", value: "hsl(0 84% 60%)" },
                { name: "card", class: "bg-card border", value: "hsl(0 0% 100%)" },
              ].map((color) => (
                <div key={color.name}>
                  <div className={`${color.class} h-16 rounded-lg shadow-sm`} />
                  <p className="text-xs font-medium mt-2">{color.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{color.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium mb-3">Chart Colors</h3>
            <div className="grid grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i}>
                  <div className={`bg-chart-${i} h-12 rounded-lg`} style={{ backgroundColor: `var(--chart-${i})` }} />
                  <p className="text-xs font-medium mt-2">chart-{i}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Typography</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-4xl font-bold">Heading 1 - 4xl Bold</p>
            <p className="text-3xl font-bold">Heading 2 - 3xl Bold</p>
            <p className="text-2xl font-semibold">Heading 3 - 2xl Semibold</p>
            <p className="text-xl font-semibold">Heading 4 - xl Semibold</p>
            <p className="text-lg font-medium">Heading 5 - lg Medium</p>
            <p className="text-base">Body - base</p>
            <p className="text-sm text-muted-foreground">Small - sm muted</p>
            <p className="text-xs text-muted-foreground">Extra small - xs muted</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-sans">Font Sans (Manrope)</span>
            <span className="font-mono text-sm">Font Mono</span>
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Buttons</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-2">Primary (Brand Primary Light - Teal)</h3>
            <p className="text-sm text-muted-foreground mb-3">Default button style for main actions</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button>Default</Button>
              <Button size="lg">Large</Button>
              <Button shape="pill">Pill Shape</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Secondary (Orange)</h3>
            <p className="text-sm text-muted-foreground mb-3">Secondary actions and emphasis</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" size="sm">
                Small
              </Button>
              <Button variant="secondary">Default</Button>
              <Button variant="secondary" size="lg">
                Large
              </Button>
              <Button variant="secondary" shape="pill">
                Pill Shape
              </Button>
              <Button variant="secondary" disabled>
                Disabled
              </Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Action (Green)</h3>
            <p className="text-sm text-muted-foreground mb-3">Positive actions like save, confirm, complete</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="action" size="sm">
                Small
              </Button>
              <Button variant="action">Default</Button>
              <Button variant="action" size="lg">
                Large
              </Button>
              <Button variant="action" shape="pill">
                Pill Shape
              </Button>
              <Button variant="action" disabled>
                Disabled
              </Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Destructive</h3>
            <p className="text-sm text-muted-foreground mb-3">Dangerous or irreversible actions</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="destructive" size="sm">
                Small
              </Button>
              <Button variant="destructive">Default</Button>
              <Button variant="destructive" size="lg">
                Large
              </Button>
              <Button variant="destructive" shape="pill">
                Pill Shape
              </Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Outline</h3>
            <p className="text-sm text-muted-foreground mb-3">Subtle actions with border emphasis</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="outline" size="sm">
                Small
              </Button>
              <Button variant="outline">Default</Button>
              <Button variant="outline" size="lg">
                Large
              </Button>
              <Button variant="outline" shape="pill">
                Pill Shape
              </Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Ghost</h3>
            <p className="text-sm text-muted-foreground mb-3">Minimal visual presence, hover reveals action</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="ghost" size="sm">
                Small
              </Button>
              <Button variant="ghost">Default</Button>
              <Button variant="ghost" size="lg">
                Large
              </Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Link</h3>
            <p className="text-sm text-muted-foreground mb-3">Text-only link style</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="link" size="sm">
                Small Link
              </Button>
              <Button variant="link">Default Link</Button>
              <Button variant="link" size="lg">
                Large Link
              </Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-3">Sizes</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon">
                <Info className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-3">Shapes</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button>Default Rounded</Button>
              <Button shape="pill">Pill Shape</Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-3">States</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button>Normal</Button>
              <Button disabled>Disabled</Button>
              <Button className="opacity-50 cursor-wait">Loading...</Button>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-3">Button Group</h3>
            <ButtonGroup>
              <Button variant="outline">Left</Button>
              <Button variant="outline">Center</Button>
              <Button variant="outline">Right</Button>
            </ButtonGroup>
          </div>
        </div>
      </section>

      {/* Form Elements */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Form Elements</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="input-default">Input (Default)</Label>
              <Input id="input-default" placeholder="Enter text..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="input-disabled">Input (Disabled)</Label>
              <Input id="input-disabled" placeholder="Disabled input" disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="textarea">Textarea</Label>
              <Textarea id="textarea" placeholder="Enter longer text..." />
            </div>
            <div className="space-y-2">
              <Label>Select</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Option 1</SelectItem>
                  <SelectItem value="2">Option 2</SelectItem>
                  <SelectItem value="3">Option 3</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-4">
            <div className="space-y-3">
              <Label>Checkbox</Label>
              <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms" className="font-normal">
                  Accept terms and conditions
                </Label>
              </div>
            </div>
            <div className="space-y-3">
              <Label>Radio Group</Label>
              <RadioGroup defaultValue="option-1">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-1" id="option-1" />
                  <Label htmlFor="option-1" className="font-normal">
                    Option 1
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-2" id="option-2" />
                  <Label htmlFor="option-2" className="font-normal">
                    Option 2
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-3">
              <Label>Switch</Label>
              <div className="flex items-center space-x-2">
                <Switch id="airplane-mode" />
                <Label htmlFor="airplane-mode" className="font-normal">
                  Airplane Mode
                </Label>
              </div>
            </div>
            <div className="space-y-3">
              <Label>Slider ({sliderValue[0]}%)</Label>
              <Slider value={sliderValue} onValueChange={setSliderValue} max={100} step={1} />
            </div>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Cards</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description goes here</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm">Card content with some example text.</p>
            </CardContent>
            <CardFooter>
              <Button size="sm">Action</Button>
            </CardFooter>
          </Card>
          <Card className="border-brand-secondary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-accent" />
                Success Card
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">A card with success styling.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2 mt-2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Badges */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Badges</h2>
        <div className="flex flex-wrap gap-3">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge className="bg-accent text-accent-foreground">Custom Accent</Badge>
          <Badge className="bg-brand-primary text-white">Brand Primary</Badge>
          <Badge className="bg-brand-secondary text-white">Brand Secondary</Badge>
        </div>
      </section>

      {/* Alerts */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Alerts</h2>
        <div className="space-y-4">
          <Alert>
            <Terminal className="h-4 w-4" />
            <AlertTitle>Default Alert</AlertTitle>
            <AlertDescription>This is a default alert with neutral styling.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error Alert</AlertTitle>
            <AlertDescription>Something went wrong. Please try again.</AlertDescription>
          </Alert>
          <Alert className="border-accent bg-accent/10">
            <CheckCircle2 className="h-4 w-4 text-accent" />
            <AlertTitle>Success Alert</AlertTitle>
            <AlertDescription>Your changes have been saved successfully.</AlertDescription>
          </Alert>
          <Alert className="border-yellow-500 bg-yellow-50">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertTitle className="text-yellow-800">Warning Alert</AlertTitle>
            <AlertDescription className="text-yellow-700">Please review before continuing.</AlertDescription>
          </Alert>
        </div>
      </section>

      {/* Avatars */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Avatars</h2>
        <div className="flex items-center gap-4">
          <Avatar className="h-8 w-8">
            <AvatarImage src="/diverse-avatars.png" />
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar className="h-10 w-10">
            <AvatarImage src="/diverse-avatars.png" />
            <AvatarFallback>MD</AvatarFallback>
          </Avatar>
          <Avatar className="h-14 w-14">
            <AvatarImage src="/diverse-avatars.png" />
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
          <Avatar className="h-10 w-10 bg-brand-primary">
            <AvatarFallback className="bg-brand-primary text-white">SC</AvatarFallback>
          </Avatar>
          <Avatar className="h-10 w-10 bg-accent">
            <AvatarFallback className="bg-accent text-white">MJ</AvatarFallback>
          </Avatar>
        </div>
      </section>

      {/* Progress & Loading */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Progress & Loading</h2>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress Bar</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setProgress(Math.max(0, progress - 10))}>
                -10
              </Button>
              <Button size="sm" variant="outline" onClick={() => setProgress(Math.min(100, progress + 10))}>
                +10
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <span className="text-sm">Spinner</span>
            <div className="flex items-center gap-4">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
            </div>
          </div>
          <div className="space-y-2">
            <span className="text-sm">Skeleton Loading</span>
            <div className="flex items-center gap-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[200px]" />
                <Skeleton className="h-4 w-[150px]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Tabs</h2>
        <Tabs defaultValue="tab1" className="w-full">
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1" className="p-4 border rounded-lg mt-2">
            Content for Tab 1
          </TabsContent>
          <TabsContent value="tab2" className="p-4 border rounded-lg mt-2">
            Content for Tab 2
          </TabsContent>
          <TabsContent value="tab3" className="p-4 border rounded-lg mt-2">
            Content for Tab 3
          </TabsContent>
        </Tabs>
      </section>

      {/* Accordion */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Accordion</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Is it styled?</AccordionTrigger>
            <AccordionContent>Yes. It comes with default styles that match the design system.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Is it animated?</AccordionTrigger>
            <AccordionContent>Yes. It's animated by default with smooth transitions.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* Dialog */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Dialog</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button>Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Dialog Title</DialogTitle>
              <DialogDescription>
                This is a dialog description. It provides context for the dialog content.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-muted-foreground">Dialog content goes here. You can put any content inside.</p>
            </div>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      {/* Dropdown Menu */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Dropdown Menu</h2>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Open Menu <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      {/* Tooltip */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Tooltip</h2>
        <TooltipProvider>
          <div className="flex gap-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>This is a tooltip</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon">
                  <Info className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>More information</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </section>

      {/* Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Table</h2>
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">John Doe</TableCell>
                <TableCell>
                  <Badge>Active</Badge>
                </TableCell>
                <TableCell>Jan 20, 2024</TableCell>
                <TableCell className="text-right">$250.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Jane Smith</TableCell>
                <TableCell>
                  <Badge variant="secondary">Pending</Badge>
                </TableCell>
                <TableCell>Jan 21, 2024</TableCell>
                <TableCell className="text-right">$150.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Bob Johnson</TableCell>
                <TableCell>
                  <Badge variant="outline">Completed</Badge>
                </TableCell>
                <TableCell>Jan 22, 2024</TableCell>
                <TableCell className="text-right">$350.00</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>

      {/* Keyboard Shortcuts */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Keyboard Shortcuts</h2>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
            <span className="text-sm text-muted-foreground">Command menu</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>⌘</Kbd>
            <Kbd>S</Kbd>
            <span className="text-sm text-muted-foreground">Save</span>
          </div>
          <div className="flex items-center gap-2">
            <Kbd>Esc</Kbd>
            <span className="text-sm text-muted-foreground">Close</span>
          </div>
        </div>
      </section>

      {/* Separator */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Separator</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm">Horizontal Separator</p>
            <Separator className="my-4" />
            <p className="text-sm text-muted-foreground">Content below separator</p>
          </div>
          <div className="flex h-8 items-center space-x-4">
            <span className="text-sm">Item 1</span>
            <Separator orientation="vertical" />
            <span className="text-sm">Item 2</span>
            <Separator orientation="vertical" />
            <span className="text-sm">Item 3</span>
          </div>
        </div>
      </section>

      {/* Scroll Area */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Scroll Area</h2>
        <ScrollArea className="h-48 w-full rounded-md border p-4">
          <div className="space-y-4">
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="text-sm">
                Scrollable content item {i + 1}
              </div>
            ))}
          </div>
        </ScrollArea>
      </section>

      {/* Spacing Reference */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Spacing Reference</h2>
        <div className="space-y-2">
          {[1, 2, 3, 4, 6, 8, 12, 16].map((size) => (
            <div key={size} className="flex items-center gap-4">
              <span className="w-12 text-sm text-muted-foreground">{size}</span>
              <div className={`h-4 bg-brand-secondary rounded`} style={{ width: `${size * 4}px` }} />
              <span className="text-xs text-muted-foreground">{size * 4}px</span>
            </div>
          ))}
        </div>
      </section>

      {/* Border Radius */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Border Radius</h2>
        <div className="flex flex-wrap gap-6">
          <div className="text-center">
            <div className="h-16 w-16 bg-brand-primary rounded-sm" />
            <p className="text-xs mt-2">rounded-sm</p>
          </div>
          <div className="text-center">
            <div className="h-16 w-16 bg-brand-primary rounded-md" />
            <p className="text-xs mt-2">rounded-md</p>
          </div>
          <div className="text-center">
            <div className="h-16 w-16 bg-brand-primary rounded-lg" />
            <p className="text-xs mt-2">rounded-lg</p>
          </div>
          <div className="text-center">
            <div className="h-16 w-16 bg-brand-primary rounded-xl" />
            <p className="text-xs mt-2">rounded-xl</p>
          </div>
          <div className="text-center">
            <div className="h-16 w-16 bg-brand-primary rounded-full" />
            <p className="text-xs mt-2">rounded-full</p>
          </div>
        </div>
      </section>
    </div>
  )
}
