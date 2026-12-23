import { PrimeReactProvider } from '@primereact/ui/config';
import KbatmyTheme from '@/themes/kbatmy-theme'

const primereact = {
  theme: {
    preset: KbatmyTheme,
    options: {
      darkModeSelector: '.dark',
    },
  },
  license: 'eyJpZCI6IjYzYzY2ZTMxLWE5YWUtNGVhYy05YzFmLTBlYTA3ODA3MjQ2MyIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTc3Nzc3ODIsImV4cCI6MTgyOTMxMzc4Mn0.ZTw40mU8Psn-p93FkTw_8S3nSCYg2nUf2QaMF5ZBJldGivu4ffPPI0zIpg1YuAmOhYdlrq8-wTd0ejjiLhzqBQ',
}

export default function PrimeProvider({ children }: { children: React.ReactNode }) {
  return (
    <PrimeReactProvider {...primereact}>
      {children}
    </PrimeReactProvider>
  )
}
