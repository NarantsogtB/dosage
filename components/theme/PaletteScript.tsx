/**
 * Өнгөний туршилт (зөвхөн preview, main-д нэгтгэхгүй).
 *
 * `?palette=tsenkher|nil|bal` → `<html data-palette>`; сонголт localStorage-д
 * хадгалагдаж хуудас хооронд хэвээр. `?palette=off` анхны өнгө рүү буцаана.
 * Токенууд app/palettes.css-д. Бүтэц, компонент огт өөрчлөгдөхгүй.
 */
const CODE = `(function(){try{var k="dosage-palette";var q=new URLSearchParams(location.search).get("palette");if(q){if(q==="off"){localStorage.removeItem(k)}else{localStorage.setItem(k,q)}}var p=localStorage.getItem(k);if(p){document.documentElement.setAttribute("data-palette",p)}}catch(e){}})();`;

export default function PaletteScript() {
  return <script dangerouslySetInnerHTML={{ __html: CODE }} />;
}
