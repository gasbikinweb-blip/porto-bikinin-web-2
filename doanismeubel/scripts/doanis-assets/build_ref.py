# Foto referensi jati modern (Unsplash License, bebas dipakai komersial). Mentah: assets doanismeubel/unsplash/
import os
from PIL import Image
SRC='assets doanismeubel/unsplash'
G={'ref-kursi-jok':['1705320678447-78c5fe2615a7','1774294067819-91abcd349372','1699588772787-1eed3b726e0a','1771254077475-175e329486c7'],
'ref-kursi-minimalis':['1748975026839-e68da17878b3','1658071372366-8a658d8a9835','1708950328524-e79b140ce570','1506439773649-6e0eb8cfb237','1650476524564-f94dc9669067'],
'ref-set-makan-6':['1758977404039-6e834be8eca8','1758977403826-01e2c8a3f68f','1758977403562-1a5fcc5af6b3'],
'ref-set-makan-bufet':['1758977404038-8aa1845d6635','1758977403395-5ae10579231f'],
'ref-meja-makan':['1585128903994-9788298932a6','1690603933976-253760032686','1516650556972-e9904734f467'],
'ref-meja-bundar':['1605239435870-67df4c54a0b3','1487015307662-6ce6210680f1'],
'ref-kursi-bar':['1761471857679-ffe51b471af0','1771365155377-d58bdc1e09b2','1761471857678-bd03dbecea04','1634798245965-03669c757183'],
'ref-armchair':['1617364852223-75f57e78dc96','1767507006161-659de38d0627','1759722667490-e5fd31b8dbd5','1763279934323-edb3735f6a6e'],
'ref-makan-keluarga':['1758977403341-0104135995af','1758977245928-296e47fa2155','1716835540586-58eb6242e95f','1758977405163-f2595de08dfe','1758977403861-7dfacf1fc55f','1581970696275-253e75ecf269'],
'ref-meja-tamu':['1581428982868-e410dd047a90','1777513538143-8525eb3943f6','1552506617-a47537f6aed6','1692262089751-7e26b69ad8d1'],
'ref-bufet':['1713810958247-01dbd76b4a61','1653971858625-9cb23d0dca80','1767963758785-b9def36c13e3','1758977404803-7bdd45c5d1aa'],
'ref-sofa':['1763565909003-46e9dfb68a00','1696778382637-21ec8b69a149','1790683969733-57f763169d56','1787369530540-17137ca09786','1644711454038-141e4bae4a52','1696778382623-8e2d2743df28'],
'ref-living':['1633505899118-4ca6bd143043','1687075196943-8e5bf699c760','1560448204-603b3fc33ddc']}
out=["// Dibuat oleh scripts/doanis-assets/build_ref.py. Foto REFERENSI dari Unsplash (bukan foto produksi Doanis).","import type { Media } from './media.generated';","","export const refPosts: Record<string, { date: string; link: string; media: Media[] }> = {"]
for k,ps in G.items():
  d=f'public/produk/{k}'; os.makedirs(d,exist_ok=True); m=[]
  for i,p in enumerate(ps,1):
    im=Image.open(f'{SRC}/{p}.jpg').convert('RGB')
    a=im.copy(); a.thumbnail((1080,1350)); a.save(f'{d}/{i:02d}.webp',quality=80)
    t=im.copy(); t.thumbnail((480,600)); t.save(f'{d}/{i:02d}-thumb.webp',quality=72)
    m.append(f"{{ type: 'image', src: '/produk/{k}/{i:02d}.webp', thumb: '/produk/{k}/{i:02d}-thumb.webp' }}")
  out.append(f"  '{k}': {{ date: '2026-12-14', link: 'https://unsplash.com/s/photos/wooden-furniture', media: [{', '.join(m)}] }},")
out.append("};")
open('src/data/ref.generated.ts','w',encoding='utf-8').write("\n".join(out)+"\n")
print('ok',len(G))
