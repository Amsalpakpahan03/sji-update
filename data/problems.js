import problemScale from '@/assets/images/illustrations/problem-scale.webp'
import problemRd from '@/assets/images/illustrations/problem-rd.webp'
import problemLegal from '@/assets/images/illustrations/problem-legal.webp'
import problemTime from '@/assets/images/illustrations/problem-time.webp'

export const problems = [
  {
    title: 'Skala Produksi',
    description: 'Permintaan naik tapi kapasitas terbatas?',
    icon: 'fas fa-chart-line',
    image: problemScale,
  },
  {
    title: 'R&D Terbatas',
    description: 'Mau produk unik tapi tim belum siap?',
    icon: 'fas fa-flask',
    image: problemRd,
  },
  {
    title: 'Perizinan Ribet',
    description: 'Pusing dengan BPOM, Halal, dan legalitas?',
    icon: 'fas fa-file-alt',
    image: problemLegal,
  },
  {
    title: 'Time to Market',
    description: 'Proses produksi terlalu lama?',
    icon: 'fas fa-clock',
    image: problemTime,
  },
]
