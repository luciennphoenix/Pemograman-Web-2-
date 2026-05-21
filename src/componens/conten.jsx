export default function content(){
    return <form class="max-w-sm mx-auto">

<div>
    <h1>About</h1>
    <p>Hai, Saya Elvira Yuniar. Saya suka membuat short story book digital. Cerita yang saya buat biasanya dibuat dengan design menarik untuk dibaca. Beberapa karya saya bagikan melalui platform Lynk.id </p>
</div>
<div class="mb-5 mt-5">
    <div class="mb-5">
    <label for="nama" class="block mb-2.5 text-sm font-medium text-heading">Name</label>
    <input type="text" id="nama" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body rounded" placeholder="Isi Nama" required />
</div>

    <label for="email" class="block mb-2.5 text-sm font-medium text-heading">Your email</label>
    <input type="email" id="email" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body rounded" placeholder="Masukan Email" required />
</div>

<div class="mb-5">
    <label for="JudulPesan" class="block mb-2.5 text-sm font-medium text-heading">Judul Pesan</label>
    <input type="text" id="JudulPesan" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body rounded" placeholder="Judul Pesan" required />
</div>

<div class="mb-5">
    <label for="pesan" class="block mb-2.5 text-sm font-medium text-heading">Pesan</label>
    <input type="text" id="pesan" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body rounded" placeholder="Isi Pesan" required />
</div>

<label for="remember" class="flex items-center mb-5">
    <input id="remember" type="checkbox" value="" class="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft" required />
    <p class="ms-2 text-sm font-medium text-heading select-none pl-2">I agree with the <a href="#" class="text-fg-brand hover:underline">terms and conditions</a>.</p>
</label>

<button type="submit" class="text-black bg-blue-200 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none rounded-full">Submit</button>
</form>
}