'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { AlertCircle, CheckCircle, CreditCard } from 'lucide-react'

interface PaymentCheckoutProps {
  amount: number
  practitionerName: string
  date: string
  time: string
  onSuccess: () => void
  onCancel: () => void
}

export default function PaymentCheckout({
  amount,
  practitionerName,
  date,
  time,
  onSuccess,
  onCancel,
}: PaymentCheckoutProps) {
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [completed, setCompleted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardData({
      ...cardData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // In production, this would integrate with Stripe or another payment provider
      setCompleted(true)
      
      setTimeout(() => {
        onSuccess()
      }, 2000)
    } catch (err) {
      setError('Payment failed. Please try again.')
      setLoading(false)
    }
  }

  if (completed) {
    return (
      <Card className="p-8 border border-border/50 text-center">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
            <CheckCircle size={32} className="text-primary" />
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-2">Payment Successful</h2>
        <p className="text-foreground/70 mb-4">Your consultation has been booked and confirmed.</p>
        <p className="text-sm text-foreground/60">Redirecting...</p>
      </Card>
    )
  }

  return (
    <Card className="p-8 border border-border/50">
      <h2 className="text-2xl font-bold mb-6">Complete Your Payment</h2>

      {error && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex items-start gap-3 text-destructive">
          <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Summary */}
      <div className="mb-6 p-4 rounded-lg bg-primary/5 border border-primary/20 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-foreground/70">Practitioner:</span>
          <span className="font-medium">{practitionerName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/70">Date & Time:</span>
          <span className="font-medium">{date} at {time}</span>
        </div>
        <div className="border-t border-primary/20 pt-2 flex justify-between font-bold">
          <span>Total Amount:</span>
          <span className="text-primary">₦{amount.toLocaleString()}</span>
        </div>
      </div>

      {/* Payment Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Cardholder Name</label>
          <Input
            type="text"
            name="cardholderName"
            placeholder="John Doe"
            value={cardData.cardholderName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Card Number</label>
          <div className="relative">
            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
            <Input
              type="text"
              name="cardNumber"
              placeholder="4532 1234 5678 9010"
              value={cardData.cardNumber}
              onChange={(e) => {
                const value = e.target.value.replace(/\s/g, '').slice(0, 16)
                const formatted = value.match(/.{1,4}/g)?.join(' ') || value
                setCardData({ ...cardData, cardNumber: formatted })
              }}
              className="pl-10"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Expiry Date</label>
            <Input
              type="text"
              name="expiryDate"
              placeholder="MM/YY"
              value={cardData.expiryDate}
              onChange={(e) => {
                let value = e.target.value.replace(/\D/g, '')
                if (value.length >= 2) {
                  value = value.slice(0, 2) + '/' + value.slice(2, 4)
                }
                setCardData({ ...cardData, expiryDate: value })
              }}
              maxLength={5}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">CVV</label>
            <Input
              type="text"
              name="cvv"
              placeholder="123"
              value={cardData.cvv}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, '').slice(0, 3)
                setCardData({ ...cardData, cvv: value })
              }}
              maxLength={3}
              required
            />
          </div>
        </div>

        <div className="pt-4 flex gap-3">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-primary hover:bg-primary/90"
            disabled={loading}
          >
            {loading ? 'Processing...' : `Pay ₦${amount.toLocaleString()}`}
          </Button>
        </div>
      </form>

      <p className="text-xs text-foreground/60 text-center mt-4">
        Your payment information is secure and encrypted.
      </p>
    </Card>
  )
}
