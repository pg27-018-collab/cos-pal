import React from 'react';
import Link from 'next/link';

export default function SizeGuidePage() {
  return (
    <div className="pt-32 pb-24 px-6 sm:px-10 max-w-4xl mx-auto space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-zinc-500 font-semibold">Client Services</p>
        <h1 className="text-4xl font-bold text-zinc-950 mt-2">Size &amp; Fit Guide</h1>
        <p className="text-sm text-zinc-600 mt-2">
          All measurements below are in inches. Need a bespoke fit? Try our{' '}
          <Link href="/custom-cosplay" className="underline font-semibold text-zinc-950">
            Custom Cosplay Atelier
          </Link>
          .
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-white/80 border border-zinc-200 overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-300 text-xs uppercase text-zinc-500">
              <th className="py-3">Size</th>
              <th className="py-3">Bust / Chest (in)</th>
              <th className="py-3">Waist (in)</th>
              <th className="py-3">Hips (in)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            <tr><td className="py-3 font-bold">XS</td><td>32–34</td><td>24–26</td><td>34–36</td></tr>
            <tr><td className="py-3 font-bold">S</td><td>34–36</td><td>26–28</td><td>36–38</td></tr>
            <tr><td className="py-3 font-bold">M</td><td>36–38</td><td>28–30</td><td>38–40</td></tr>
            <tr><td className="py-3 font-bold">L</td><td>38–41</td><td>30–33</td><td>40–43</td></tr>
            <tr><td className="py-3 font-bold">XL</td><td>41–44</td><td>33–36</td><td>43–46</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
