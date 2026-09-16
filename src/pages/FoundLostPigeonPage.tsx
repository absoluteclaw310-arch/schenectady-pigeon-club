export default function FoundLostPigeonPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-serif font-bold text-green-900 mb-8 text-center">Found a Lost Pigeon?</h1>

      <div className="bg-white rounded-lg shadow-sm border p-8 space-y-8">
        <section>
          <h2 className="text-xl font-bold text-green-900 mb-4">First things first</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p className="font-bold text-lg">Water:</p>
            <p>Most lost birds are hungry and thirsty. Water is necessary before all else. Since pigeons drink by suction, any water container should be at least 1 in. (2.5 cm) deep. An open container, i.e., a dish, an old margarine container tub, etc., is best. While a thirsty bird may drink immediately, it also may not. A bird which has gone without water for a while is sometimes a bit less than itself. It may be so exhausted, it doesnt even realize that water is in front of it, especially if the water container you use is different from what it is familiar with. A trick Ive often used is to trickle a few drops of water from on high into the container to make a splashing sound. When they hear that, most birds will invariably head to drink. If a bird looks really exhausted, Gatorade or other proprietary sports drink may be added to the water. A teaspoon or two per cup (250 ml) of water will help replenish electrolytes.</p>

            <p>Pigeons are grain eaters. While park pigeons will eat bread, most domestic birds have been raised on a multi-grain mixture and have never seen a slice of it. In fact, they would likely ignore it as possible food. Instead of bread, you might try feeding them something else from around the house. Popcorn (maize), rice, split peas, barley, buckwheat (kasha), canary seed, etc., are all good first options to feed a lost bird with. THESE GRAINS SHOULD NOT BE COOKED OR POPPED BUT FED RAW. Water should also be provided since pigeons normally drink immediately after eating.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-green-900 mb-4">What Should I Keep It In?</h2>
          <p className="text-gray-700 leading-relaxed">Any container that a dog or cat cant get into will be fine. An old bird cage will hold the pigeon for a day or so with no problem, as will a cardboard box - a screen on top of such a box is better than simply closing the flaps since there will then be enough light for the bird to see to eat and drink.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-green-900 mb-4">Finding the birds owner</h2>
          <p className="text-gray-700 leading-relaxed">If the bird has a band on its leg, the owner can sometimes be traced through one of the national pigeon organizations. However, this is often not even necessary. After twenty-four to forty-eight hours rest with food and water, most homing pigeons are more than capable of finding their way home on their own. Simply release the bird in an area free of wires or other obstacles and it will usually head home immediately. NEVER try to attach a note to the owner by rubber banding it to the birds leg. This cuts off the legs blood circulation and often leads to gangrene and amputation of the limb.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-green-900 mb-4">What if it wont go home?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">Many birds can be traced to their owner by the numbered band (ring) on their leg. In North America, homing pigeons normally carry bands with a combination of the year plus the initials:</p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
            <li><strong>AU</strong> -- American Racing Pigeon Union</li>
            <li><strong>IF</strong> -- International Federation</li>
            <li><strong>C.U.</strong> -- Canadian Racing Pigeon Union</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">Outside of North America, racing homers can be traced through the national racing club of the country of origin.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-green-900 mb-4">Non-homing pigeons:</h2>
          <p className="text-gray-700 leading-relaxed mb-4">There are ONLY 200 breeds of pigeon. Some fly very well, some dont. Those which carry a band marked with NPA National Pigeon Association can sometimes be tracked to the owner. Many, however, can not because these bands are also sold through feedstores and other outlets where permanent records are not kept.</p>
          <p className="text-gray-700 leading-relaxed">If the bird carries a band with other letters than those listed above for racing homers or for NPA banded birds, it may be privately banded or belong to someone who has banded with a specialty club band. Your local feed store often knows many of the pigeon breeders close to you and can often refer you to one of them. Such individuals often know of local club secretaries who may be able to help you.</p>
          <p className="text-gray-600 italic mt-4">By Frank Mosca</p>
        </section>

        <section className="bg-gray-50 rounded-lg p-6">
          <h3 className="font-bold text-green-900 mb-3">External Resources:</h3>
          <div className="flex flex-wrap gap-4">
            <a href="http://www.pigeon.org/" target="_blank" rel="noopener noreferrer" className="text-green-900 underline">American Racing Pigeon Union</a>
            <a href="http://www.ifpigeon.com/" target="_blank" rel="noopener noreferrer" className="text-green-900 underline">International Federation</a>
            <a href="https://www.canadianracingpigeonunion.ca/" target="_blank" rel="noopener noreferrer" className="text-green-900 underline">Canadian Racing Pigeon Union</a>
            <a href="http://www.npausa.com/" target="_blank" rel="noopener noreferrer" className="text-green-900 underline">National Pigeon Association</a>
          </div>
        </section>
      </div>
    </div>
  );
}
