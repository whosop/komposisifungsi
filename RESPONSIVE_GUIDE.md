# Panduan Responsive Design - Interactive Math Lab

## Breakpoints yang Digunakan

Website ini menggunakan breakpoint standar Tailwind CSS:

- **Mobile**: < 768px (sm)
- **Tablet**: 768px - 1023px (md)
- **Laptop**: 1024px - 1279px (lg)
- **Desktop**: ≥ 1280px (xl)

## Fitur Responsive

### 1. **Navigation Bar**
- **Mobile**: Hamburger menu dengan overlay fullscreen
- **Tablet & Desktop**: Horizontal navigation links
- Logo dan button menyesuaikan ukuran layar

### 2. **Typography**
- **H1**: 2.5rem (mobile) → 3.5rem (tablet) → 4rem (desktop)
- **H2**: 2rem (mobile) → 2.5rem (tablet) → 3rem (desktop)
- **H3**: 1.5rem (mobile) → 1.75rem (tablet) → 2rem (desktop)
- **Body text**: Menyesuaikan dengan ukuran layar

### 3. **Layout**
- **Grid**: 1 kolom (mobile) → 2 kolom (tablet) → 3 kolom (desktop)
- **Padding**: Lebih kecil di mobile, lebih besar di desktop
- **Spacing**: Margin dan gap menyesuaikan ukuran layar

### 4. **Cards & Components**
- Glass cards dengan padding responsif
- Buttons full-width di mobile, auto di desktop
- Images dan icons menyesuaikan ukuran

### 5. **Mobile Menu**
- Tombol hamburger muncul di layar < 768px
- Menu overlay dengan animasi smooth
- Auto-close saat link diklik

## Testing

Untuk menguji responsive design:

1. **Browser DevTools**:
   - Chrome: F12 → Toggle device toolbar (Ctrl+Shift+M)
   - Firefox: F12 → Responsive Design Mode (Ctrl+Shift+M)

2. **Test pada device nyata**:
   - Smartphone (320px - 767px)
   - Tablet (768px - 1023px)
   - Laptop (1024px+)

3. **Orientasi**:
   - Portrait (vertikal)
   - Landscape (horizontal)

## Optimasi Performance

- CSS transitions hanya pada properties yang diperlukan
- `will-change` untuk GPU acceleration
- Throttled scroll events (100ms)
- Passive event listeners
- RequestAnimationFrame untuk smooth animations

## Touch Device Support

- Larger touch targets (min 44px)
- Tap highlight color
- Hover effects disabled pada touch devices
- Smooth scrolling

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

## File yang Dimodifikasi

1. `styles.css` - Responsive CSS rules
2. `common.js` - Mobile menu functionality
3. Semua file HTML - Responsive classes

## Tips Maintenance

1. Selalu test di multiple devices
2. Gunakan Tailwind responsive prefixes (sm:, md:, lg:, xl:)
3. Prioritas mobile-first approach
4. Optimize images untuk mobile
5. Test performance di slow connections
