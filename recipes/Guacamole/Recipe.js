const recipeData = {"title":"Guacamole","version":"1.0.0","type":"Condiment","meal":["Condiment"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Guacamole`,`Condiment`,`A really great Guacamole, the way itís made in Mexico and in the best Mexican restaurants around the world! The secret step that makes this so special is making a paste with onion, chilli, coriander/cilantro and salt before adding the avocado. Mashing is key to release flavour. And nobody wants raw onion chunks in their guac!`);

i = new info('Prep Time', '10 min');
  
i = new serving('Yield', 5, 'Serves');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
i.add(2, ' tbsp finely chopped white onion<note-ref>, or red / brown / yellow onion</note-ref> ');
i.add(1, ' tbsp jalape√±o chilli<note-ref>, or other chilli of choice, adjust to taste</note-ref>');
i.add(0.5, ' tsp salt<note-ref>, extra to taste</note-ref>');
i.add(0.25, ' cup coriander / cilantro leaves<note-ref>, roughly chopped</note-ref>');
i.add(2, ' medium avocados <note-ref>, note 1</note-ref>');
i.add('Lime juice<note-ref>, to taste, &frac14; - &frac12; lime</note-ref>');
i.add(1, ' ripe tomato<note-ref>, optional, peeled, deseeded and chopped</note-ref>');

m = new method('');
m.add('Place the onion, jalape√±o, salt and half the coriander on a cutting board and use a fork to mash until juicy. OR do this in a mortar and pestle - grind into a paste.');
m.add('Scrape into a bowl, add avocado and remaining coriander, and mash to desired consistency.');
m.add('Do a taste test then adjust to your taste: salt, lime juice for sour, more chilli for spiciness.');
m.add('If using tomatoes, stir through. Serve with corn chips!');

n = new notes();
n.add('Avocado must be super ripe! ');
n.add('Guacamole is one of those things best made fresh. But I picked up the most AMAZING TIP EVER from this Make Ahead Guacamole from my friend Claire over at Sprinkles and Sprouts. Put in an airtight container, smooth top and cover with thin layer of water or olive oil. Avocado is so dense, the water doesnít get absorbed at all. Your dip will stay beautifully green for 2 whole days!!!');
n.add('What I do is make batches of the paste and have the coriander and lime chopped and ready to go. Then just before serving, I cut the avocados and make the guacamole - itís very quick and there are always people willing to pitch in!');
n.add('I ground up all the coriander into the paste rather than stirring half in later. It doesnít make a huge difference to flavour, itís up to you which way you prefer.');

n = new nutrition();
n.serve = '77g';
n.energy = '130cal';
n.protein.v = '1g';
n.fat.v = '11g';
n.sfat.v = '1g';
n.carbs.v = '7g';
n.fibre.v = '5g';
n.Fe.v = '0.5mg';
n.Na.v = '238mg';
n.K.v = '389mg';
n.Ca.v = '10mg';
n.vitA.v = '115IU';
n.vitC.v = '8.3mg';
n.show();



