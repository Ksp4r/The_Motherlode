const recipeData = {"title":"Jamaican Rice & Beans","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Jamaican Rice & Beans`,`Side`);
	h.add(`Perfumed with thyme and all spice with a hint of traditional warmth from fresh chilli, this Jamaican coconut rice makes the perfect side dish for tropical themed foods such as ${lnk('Jamaican Jerk Fish','Jerk Fish')} with a side of ${lnk('Jamaican Slaw','Jamaican Slaw')}!`);
	h.add(`Ordinarily, this dish is prepared on the stove. But I find the most fuss-free way to make coconut rice is in the oven.Fluffier, no scorched base, entirely hands off. Try it. You'll be converted for life!`);
	
i = new info('Prep Time', '10 min');
	
i = new info('Cook Time', '45 min');
	
i = new serving('Yield', 6, 'Serves');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('');
	i.add(50, 'g unsalted butter<note-ref>, or 2 tbsp canola / vegetable oil</note-ref>');
	i.add(2, ' cloves garlic<note-ref>, finely minced</note-ref>');
	i.add(1, ' small onion<note-ref>, finely chopped</note-ref>');
	i.add(1, ' tsp dried thyme');
	i.add(1, ' tsp allspice<note-ref>, sub mixed spice</note-ref>');
	i.add(2, ' bay leaves<note-ref>, fresh if possible</note-ref>');
	i.add(1, ' scotch bonnet / habanero chilli<note-ref>, optional, whole, note 1</note-ref>');
	i.add(2, ' x 400g cans red kidney beans<note-ref>, drained, note 2</note-ref>');
	i.add(400, 'ml coconut milk<note-ref>, note 3</note-ref>');
	i.add(250, 'ml water');
	i.add(1, ' tsp cooking salt');
	i.add(400, 'g long grain rice');
	
m = new method('');
	m.add('Preheat oven to 200&deg;C. Melt butter over medium-high heat in a medium or large ovenproof pot. <note-ref>Note 5.</note-ref> Cook garlic, onion, thyme, all spice, bay leaves and scotch bonnet until onion is translucent. <note-ref>~ 3 minutes.</note-ref>');
	m.add('Add coconut milk, water, beans and salt. Once it comes to a simmer, add rice then give it a quick stir. Once you see bubbles breaking the surface, immediately cover then transfer to oven.');
	m.add('Bake for 40 minutes. All liquid should be absorbed <note-ref>(tilt to check)</note-ref> though you will have some coconut cream on the surface.');
	m.add('Leave the pot on the counter with the lid on for 15 minutes. Then fluff and serve!');
	
n = new notes();
	n.add('Chilli adds a subtle hint of heat and flavour into this dish. Authentic! But you can skip it, if you prefer not spicy. <br/><br/>Scotch bonnet is traditional but hard to find, so Habanero makes a great sub (sold at Coles, Woolies, some Harris Farms) else use a large red cayenne pepper or 1 birds eye chilli.');
	n.add('Black beans also work and will look similar. Other beans will work fine too.');
	n.add('Not all coconut milk is created equal! Cheaper milk has less coconut, more water and less coconut flavour. Aim for > 70% (I use Ayam which is 89%). Check the ingredients label. Low fat doesn’t have as good a coconut flavour. But it will work.');
	n.add('Long grain rice works best as the grains will separate best. But you can also use basmati, jasmine and medium grain rice. Recipe will work for sushi rice (short grain rice) but the rice will be stickier (because that’s the nature of the rice). Recipe not suitable for brown rice, risotto (arborio), paella or faux rice (cauliflower, quinoa).');
	n.add('No oven proof pot? Once the liquid with the rice and beans in it comes back up to a simmer, pour everything into a baking dish. Cover tightly with foil and add 5 minutes to the bake time to allow for the temperature to come back up in the oven.');
	n.add('Rice will keep for 2 days in the fridge, or 3 months in the freezer.');
	


