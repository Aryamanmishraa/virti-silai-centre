import { Scissors, Shirt, Ruler, Layers } from 'lucide-react'

export const navItems = [
  { label:'Services', href:'#services' }, { label:'Rates', href:'#rates' },
  { label:'Guide', href:'#guide' },
  { label:'Reviews', href:'#reviews' }, { label:'Contact', href:'#contact' }
]

export const services = [
  { icon: Shirt, title:'Blouse Stitching', text:'Carefully fitted blouses with basic, lined and neck-design options.', note:'Starting from ₹250', popular:true, image:'/blouse-stitching.webp' },
  { icon: Ruler, title:'Kurti / Tunic', text:'Custom kurti and tunic stitching with personalised fitting options.', note:'Custom fitting +₹50', popular:false, image:'/kurtis-tunic.webp' },
  { icon: Layers, title:'Salwar Suit', text:'Kurta and bottom stitching, with optional lining for a neat finish.', note:'Starting from ₹650', popular:false, image:'/salwar-suit.webp' },
  { icon: Scissors, title:'Alterations', text:'Basic fitting adjustments and alterations for everyday garments.', note:'Starting from ₹50', popular:false, image:'/alterations.webp' }
]

export const rates = [
  { name:'Basic Cotton Blouse', price:'₹250', detail:'Basic blouse stitching', popular:false },
  { name:'Ready to Wear Saree', price:'₹250', detail:'Ready-to-wear saree stitching', popular:false },
  { name:'Blouse with Lining Included', price:'₹350', detail:'Stitching with lining', popular:true },
  { name:'Neck Design', price:'₹50', detail:'Additional charge per design', popular:false, addon:true },
  { name:'Kurti / Tunic Stitching', price:'Contact for Price', detail:'Custom stitching · final price on enquiry', popular:false },
  { name:'Custom Fitting', price:'₹50', detail:'Additional fitting option', popular:false, addon:true },
  { name:'Pocket Option', price:'Contact for Price', detail:'Available · price on enquiry', popular:false },
  { name:'Kurta + Bottom', price:'Contact for Price', detail:'Salwar suit stitching · final price on enquiry', popular:false },
  { name:'Kurta with Lining Included + Bottom', price:'₹650', detail:'Lined kurta with bottom stitching', popular:false },
  { name:'Kurta + Bottom with Lining Included', price:'₹800', detail:'Complete lining included', popular:false },
  { name:'Basic Alterations', price:'₹50', detail:'Starting from · exact work price may vary', popular:false }
]

export const reviews = [
  { name:'Priya Sharma', text:'Every little detail was remembered. My blouse fit beautifully and the finishing was exceptional.', occasion:'Designer blouse' },
  { name:'Meera Kapoor', text:'The alterations were so natural—I could not tell which piece had been changed. Truly skilled work.', occasion:'Alterations' },
  { name:'Neha Verma', text:'The salwar suit felt comfortable, flattering and completely personal. The finishing was lovely.', occasion:'Custom salwar suit' },
  { name:'Aarohi Jain', text:'Quick turnaround, thoughtful suggestions and lovely hand finishing. My new favourite tailor.', occasion:'Custom kurti' }
]

export const measurementSteps = [
  { title:'Bust', text:'Measure around the fullest part, keeping the tape comfortably level.' },
  { title:'Waist', text:'Measure at your natural waistline, neither too tight nor too loose.' },
  { title:'Hip', text:'Measure around the fullest part of your hips while standing naturally.' },
  { title:'Shoulder', text:'Measure from the edge of one shoulder to the edge of the other.' },
  { title:'Sleeve', text:'Measure from shoulder to your desired sleeve length.' },
  { title:'Garment length', text:'Measure from shoulder or waist to the preferred finished length.' }
]
