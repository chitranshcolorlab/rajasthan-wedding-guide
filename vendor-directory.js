const vendorDirectory = (() => {
  const API='https://script.google.com/macros/s/AKfycbz8SfXfcYwH5giymrCmKOGf9w_kmXjXGBiQ6CtrI2Btl7K3zDja5xcLGOwSEtD-XwM8eg/exec';
  const norm=s=>String(s||'').trim().toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,' ').trim();function sameCat(a,b){const x=norm(label(a)),y=norm(label(b));if(!x||!y)return false;if(x===y)return true;if(x.includes('photograph')&&y.includes('photograph'))return true;return x.replace(/s\b/g,'')===y.replace(/s\b/g,'')}

  const labels = {
    'decorators and tent house': 'Planning & Decor',
    'planning and decor': 'Planning & Decor',
    'other wedding service': 'Other Wedding Services',
    'other wedding services': 'Other Wedding Services'
  };
  const label = category => Object.hasOwn(labels, norm(category)) ? labels[norm(category)] : category;

  async function approvedItems() {
    const response = await fetch(API + '?action=list&_=' + Date.now(), { cache: 'no-store' });
    if (!response.ok) throw new Error('Could not load listings');
    const data = await response.json();
    if (!data.ok || !Array.isArray(data.items)) throw new Error('Invalid listing response');
    return data.items.filter(item => norm(item.Status ?? item.status) === 'approved');
  }

  return { approvedItems, label, norm, sameCat };
})();
