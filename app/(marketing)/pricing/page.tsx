import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started',
    features: [
      '3 active goals',
      'Unlimited tasks',
      'Basic focus timer',
      'Today view',
    ],
  },
  {
    name: 'Starter',
    price: '$4.99',
    description: 'For serious achievers',
    features: [
      '10 active goals',
      'Unlimited tasks',
      'Advanced focus tracking',
      '10 AI-generated vision images/month',
      'Export data',
    ],
  },
  {
    name: 'Achiever',
    price: '$9.99',
    description: 'For ambitious goals',
    features: [
      '50 active goals',
      'Unlimited tasks',
      'Unlimited focus tracking',
      '50 AI vision images/month',
      '200 voice inputs/month',
      'Priority support',
    ],
    popular: true,
  },
  {
    name: 'Visionary',
    price: '$19.99',
    description: 'Unlimited everything',
    features: [
      'Unlimited goals',
      'Unlimited tasks',
      'Unlimited AI features',
      'Unlimited voice inputs',
      'Premium support',
      'Early access to new features',
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl text-gray-600">
            Choose the plan that fits your ambitions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {tiers.map((tier) => (
            <Card key={tier.name} className={tier.popular ? 'border-2 border-blue-500' : ''}>
              <CardHeader>
                {tier.popular && (
                  <div className="bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full w-fit mb-2">
                    POPULAR
                  </div>
                )}
                <CardTitle>{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.price !== '$0' && <span className="text-gray-600">/month</span>}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/register" className="w-full">
                  <Button className="w-full" variant={tier.popular ? 'default' : 'outline'}>
                    Get Started
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
