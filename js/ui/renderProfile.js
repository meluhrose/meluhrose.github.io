export function renderProfile(profile) {
  const avatar =
    profile?.avatar?.url || "https://placehold.co/100";

  const banner =
    profile?.banner?.url || "https://placehold.co/1200x300";

  const listings = profile?.listings || [];
  const bids = profile?.bids || [];

  return `
    <div class="max-w-6xl mx-auto p-6">

      <div class="relative mb-20">
        <img src="${banner}" alt="Banner" class="w-full h-56 object-cover rounded-3xl border border-gray-200">

        <div class="absolute -bottom-14 left-6">
          <img src="${avatar}" alt="${profile.name}" class="w-28 h-28 rounded-full border-4 primary-color object-cover">

          <button id="edit-profile-btn" class="mt-2 w-full text-center text-sm primary-color">
            <i class="fa-solid fa-pen"></i>
          </button>
        </div>
      </div>

      <div class="ml-0 md:ml-36 mb-10">
        <h1 class="text-2xl font-bold">${profile.name}</h1>

        <p class="text-gray-600 mt-2">
          ${profile.bio || "No bio yet."}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div class="container border border-gray-200 rounded-3xl p-6">
          <h2 class="text-xl font-bold font-syncopate mb-4">LISTINGS</h2>

          <div class="space-y-3">
            ${listings.length === 0
              ? `<p>No listings yet.</p>`
              : listings.map((listing) => `
                <a href="#/listing/${listing.id}" class="block bg-white font-bold rounded-2xl p-4">
                  ${listing.title}
                </a>
              `).join("")
            }
          </div>
        </div>

        <div class="container border border-gray-200 rounded-3xl p-6">
          <h2 class="text-xl font-bold font-syncopate mb-4">BIDS</h2>

          <div class="space-y-3">
            ${bids.length === 0
              ? `<p>No bids yet.</p>`
              : bids.map((bid) => `
                <div class="bg-white font-bold rounded-2xl p-4 flex justify-between">
                  <span>
                    ${bid.listing?.title || "Listing"}
                  </span>

                  <span class="primary-color font-bold">
                    ${bid.amount} NOK
                  </span>
                </div>
              `).join("")
            }
          </div>
        </div>

      </div>
    </div>
  `;
}