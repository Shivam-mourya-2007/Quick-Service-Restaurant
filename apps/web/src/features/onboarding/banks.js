import amexLogo from '@/assets/cards/amex.webp'
import axisLogo from '@/assets/cards/axis.webp'
import hdfcLogo from '@/assets/cards/hdfc.webp'
import iciciLogo from '@/assets/cards/icici.webp'
import kotakLogo from '@/assets/cards/kotak.webp'
import sbiLogo from '@/assets/cards/sbi.webp'

export const BANKS = [
  {
    id: 'hdfc',
    name: 'HDFC Bank',
    subtitle: 'Great dining offers',
    logo: hdfcLogo,
    logoClassName: 'size-full object-cover',
  },
  {
    id: 'icici',
    name: 'ICICI Bank',
    subtitle: 'Exclusive restaurant deals',
    logo: iciciLogo,
    logoClassName: 'size-full scale-[1.18] object-cover',
  },
  {
    id: 'axis',
    name: 'Axis Bank',
    subtitle: 'Exclusive restaurant deals',
    logo: axisLogo,
    logoClassName: 'size-full scale-[1.18] object-cover',
  },
  {
    id: 'sbi',
    name: 'SBI Card',
    subtitle: 'Better savings.',
    logo: sbiLogo,
    logoClassName: 'size-full object-cover',
  },
  {
    id: 'kotak',
    name: 'Kotak Mahindra Bank',
    subtitle: 'Tasty offers, always',
    logo: kotakLogo,
    logoClassName: 'size-full object-cover',
  },
  {
    id: 'amex',
    name: 'American Express',
    subtitle: 'Premium',
    logo: amexLogo,
    logoClassName: 'size-full object-cover',
  },
]
