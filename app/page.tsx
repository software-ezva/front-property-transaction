import {
  ArrowRight,
  TrendingUp,
  Shield,
  CheckCircle,
  Users,
  BarChart,
  ListTodo,
  FileText,
  Activity,
  Home,
} from "lucide-react";
import Link from "next/link";
import Button from "@/components/atoms/Button";
import { ENTERPRISE } from "@/utils/enterprise";
import { ENDPOINTS } from "@/lib/constants";

const features = [
  {
    icon: Activity,
    title: "Smart Transaction Workflows",
    description:
      "Guide your transactions step-by-step with automated workflows. From 'Listing for sale' to 'Lease', tracking progress has never been easier.",
    color: "primary",
  },
  {
    icon: ListTodo,
    title: "Customizable Checklists",
    description:
      "Every deal is unique. Customize your checklists on the fly, adding new items and lists to ensure every detail is covered.",
    color: "secondary",
  },
  {
    icon: FileText,
    title: "Document Management",
    description:
      "Streamline your paperwork. Integrated document management features are currently in development to centralize your transaction files.",
    color: "tertiary",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary font-primary">
                {ENTERPRISE.name}
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href={`${ENDPOINTS.auth0.SIGNUP}&returnTo=/api/auth/login-callback`}
              >
                <Button variant="ghost">Sign Up</Button>
              </Link>
              <Link
                href={`${ENDPOINTS.auth0.LOGIN}?returnTo=/api/auth/login-callback`}
              >
                <Button>Login</Button>
              </Link>
              <Link href={ENDPOINTS.auth0.LOGOUT}>
                <Button>Logout</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-card via-background to-card overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground font-primary leading-tight">
                  Real Estate
                  <span className="block text-primary">Management</span>
                  <span className="block text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-normal">
                    Simplified
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl font-secondary leading-relaxed">
                  {ENTERPRISE.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={`${ENDPOINTS.auth0.SIGNUP}&returnTo=/api/auth/login-callback`}
                >
                  <Button
                    size="lg"
                    className="text-lg px-8 py-4 w-full sm:w-auto"
                  >
                    Start Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link
                  href={`${ENDPOINTS.auth0.LOGIN}?returnTo=/api/auth/login-callback`}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-lg px-8 py-4 w-full sm:w-auto"
                  >
                    Login
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-card rounded-2xl shadow-2xl border border-border overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="bg-primary/10 rounded-lg p-4">
                        <BarChart className="w-8 h-8 text-primary mb-2" />
                        <div className="h-3 bg-primary/20 rounded w-full"></div>
                      </div>
                      <div className="bg-secondary/10 rounded-lg p-4">
                        <Home className="w-8 h-8 text-secondary mb-2" />
                        <div className="h-3 bg-secondary/20 rounded w-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/10 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-primary">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-muted-foreground font-secondary max-w-3xl mx-auto">
              Powerful tools designed specifically for real estate professionals
              and their clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4 font-secondary">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transaction Coordinator Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-primary">
                Your Personal Transaction Coordinator
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed font-secondary">
                Act as a transaction coordinator agent and track the workflow of
                every deal. Our system guides you step-by-step through
                completing property transactions efficiently.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-primary/10 p-2 rounded-full">
                    <CheckCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">
                      Automated Workflows
                    </h3>
                    <p className="text-muted-foreground">
                      Start transactions with templates like "Listing for sale"
                      or "Purchase" that come with pre-set checklists.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-secondary/10 p-2 rounded-full">
                    <TrendingUp className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">
                      Flexible Customization
                    </h3>
                    <p className="text-muted-foreground">
                      Add new checklists or items on the fly. Whether it's
                      adding "Checklist F" to a workflow or a specific item like
                      "Submit financing documents".
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="mt-1 bg-tertiary/10 p-2 rounded-full">
                    <Users className="w-5 h-5 text-tertiary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">
                      Progress Tracking
                    </h3>
                    <p className="text-muted-foreground">
                      Mark items like "Sign purchase agreement" as Completed.
                      Receive automatic notifications and keep everyone aligned.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 lg:mt-0 relative">
              <div className="bg-card rounded-2xl shadow-xl border border-border p-8">
                <div className="space-y-6">
                  <div className="flex justify-between items-center border-b border-border pb-4">
                    <div>
                      <div className="text-sm text-muted-foreground">
                        Transaction
                      </div>
                      <div className="font-bold text-lg">
                        123 Main St - Listing for Lease
                      </div>
                    </div>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      In Progress
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-sm font-medium line-through text-muted-foreground">
                          Initial Inspection
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        Completed
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg shadow-sm">
                      <div className="flex items-center space-x-3">
                        <div className="w-5 h-5 rounded-full border-2 border-primary"></div>
                        <span className="text-sm font-medium">
                          Marketing Materials
                        </span>
                      </div>
                      <span className="text-xs text-primary font-medium">
                        In Progress
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg opacity-60">
                      <div className="flex items-center space-x-3">
                        <div className="w-5 h-5 rounded-full border-2 border-muted-foreground"></div>
                        <span className="text-sm font-medium">
                          Client Review
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        Pending
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-primary">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground font-secondary max-w-3xl mx-auto">
              Follow these simple steps to streamline your real estate transactions
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center relative">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold font-primary shadow-lg">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Create Transaction</h3>
              <p className="text-muted-foreground">
                Start a new deal for a property and assign a client.
              </p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold font-primary shadow-lg">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">
                Select Workflow
              </h3>
              <p className="text-muted-foreground">
                Choose a template like "Purchase" or "Listing" to get started.
              </p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold font-primary shadow-lg">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Customize Items</h3>
              <p className="text-muted-foreground">
                Add specific checklists and items tailored to this deal.
              </p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold font-primary shadow-lg">
                4
              </div>
              <h3 className="text-xl font-semibold mb-3">Track & Complete</h3>
              <p className="text-muted-foreground">
                Mark items as done and watch your progress bar fill up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">10hrs+</div>
              <p className="text-lg opacity-90">Saved per week per agent</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">30%</div>
              <p className="text-lg opacity-90">Faster transaction closing</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">0</div>
              <p className="text-lg opacity-90">Missed critical deadlines</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-primary">
              Trusted by Professionals
            </h2>
            <p className="text-xl text-muted-foreground font-secondary max-w-3xl mx-auto">
              See what transaction coordinators are saying about Home Connect
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-xl border border-border shadow-sm">
              <div className="flex items-center space-x-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                      clipRule="evenodd"
                    />
                  </svg>
                ))}
              </div>
              <p className="text-muted-foreground mb-6">
                "The customized checklists saved me so much time. I can finally
                keep track of 10+ transactions without losing my mind."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                  SJ
                </div>
                <div>
                  <h4 className="font-bold">Sarah Jenkins</h4>
                  <p className="text-sm text-muted-foreground">
                    Transaction Coordinator
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card p-8 rounded-xl border border-border shadow-sm">
               <div className="flex items-center space-x-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                      clipRule="evenodd"
                    />
                  </svg>
                ))}
              </div>
              <p className="text-muted-foreground mb-6">
                "Home Connect makes it easy to assign different workflows for
                leases and sales. Highly recommended!"
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center text-secondary font-bold">
                  MR
                </div>
                <div>
                  <h4 className="font-bold">Michael Ross</h4>
                  <p className="text-sm text-muted-foreground">
                    Real Estate Agent
                  </p>
                </div>
              </div>
            </div>

             <div className="bg-card p-8 rounded-xl border border-border shadow-sm md:col-span-2 lg:col-span-1">
               <div className="flex items-center space-x-1 mb-4 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                      clipRule="evenodd"
                    />
                  </svg>
                ))}
              </div>
              <p className="text-muted-foreground mb-6">
                "The notification system ensures I never miss a deadline. It's
                like having a personal assistant."
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-tertiary/20 rounded-full flex items-center justify-center text-tertiary font-bold">
                  EL
                </div>
                <div>
                  <h4 className="font-bold">Emily Liu</h4>
                  <p className="text-sm text-muted-foreground">Broker</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground font-primary">
            Ready to Organize Your Transactions?
          </h2>
          <p className="text-xl text-muted-foreground mb-10 font-secondary max-w-2xl mx-auto">
            Join thousands of real estate professionals who trust Home Connect to
            manage their deals efficienty.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`${ENDPOINTS.auth0.SIGNUP}&returnTo=/api/auth/login-callback`}
            >
              <Button size="lg" className="px-12 py-6 text-lg w-full sm:w-auto">
                Get Started for Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-primary">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground font-secondary max-w-3xl mx-auto">
              Choose the plan that fits your business size
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter Plan */}
            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm flex flex-col">
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-2">Starter</h3>
                <p className="text-muted-foreground">For solo agents</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold">$29</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Up to 5 active transactions</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Standard checklists</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Email support</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full">
                Choose Starter
              </Button>
            </div>

            {/* Pro Plan */}
            <div className="bg-primary/5 p-8 rounded-2xl border-2 border-primary shadow-lg flex flex-col relative transform scale-105 z-10">
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                POPULAR
              </div>
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-2">Pro</h3>
                <p className="text-muted-foreground">For growing teams</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold">$79</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Unlimited transactions</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Custom workflows</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Priority support</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Team collaboration</span>
                </li>
              </ul>
              <Button size="lg" className="w-full">
                Choose Pro
              </Button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-card p-8 rounded-2xl border border-border shadow-sm flex flex-col">
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-2">Enterprise</h3>
                <p className="text-muted-foreground">For large brokerages</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold">Custom</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Advanced security</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Custom integrations</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span>Dedicated account manager</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-primary">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-bold mb-2">
                Can I customize the checklists?
              </h3>
              <p className="text-muted-foreground">
                Yes! You can use our pre-built templates for Lease and Sale or
                create your own custom workflows from scratch.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-bold mb-2">
                Is my data secure?
              </h3>
              <p className="text-muted-foreground">
                Absolutely. We use bank-level encryption to ensure your
                transaction details and client information are always protected.
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-bold mb-2">
                Do you offer a free trial?
              </h3>
              <p className="text-muted-foreground">
                Yes, you can try the Pro plan for free for 14 days. No credit
                card required to start.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-primary mb-4 font-primary">
              {ENTERPRISE.name}
            </h3>
            <p className="text-muted-foreground mb-8">
              The complete solution for modern real estate management
            </p>
            <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
