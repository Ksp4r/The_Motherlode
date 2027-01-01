const recipeData = {"title":"Chocolate Mirror Glaze","version":"3.0.0","type":"Dessert","meal":["Dessert","Frosting"],"style":[],"diet":["Nut Free","Gluten Free"],"hero":["Cocoa"],"keyword":[]}

//Version 3.0.0






h = new header(`Chocolate Mirror Glaze`,`Dessert`);
	h.add('Deceptively straight forward, it mainly takes patience! ');
	h.add('The 3 key things for a flawless, reflective mirror glaze are smooth frosting and level cake – because bumps and dents show up on shiny glazes, the glaze is completely smooth - just follow my recipe, and the glaze is at 30&deg;C so it spreads smoothly for a thin, flawless finish.');
	h.add('Proper Mirror Glazes are no thicker than 3mm and are not made with condensed milk, for superior results.');
	
i = new info('Prep Time', '1 hr');

i = new info('Cooling Time', '5 hr');

i = new serving('Yield', 12, 'serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add('Cake of choice');
	i.add(2, ' batches ' + lnk('Chocolate Ganache'));
i = new ingredient('Gelatine for Glaze:');
	i.add(35, 'ml water','cold from tap');
	i.add(4, ' tsp gelatine powder');
i = new ingredient('Mirror Glaze:');
	i.add(160, 'ml water');
	i.add(160, 'ml cream','note 1');
	i.add(100, 'g cocoa powder','unsweetened, sifted, preferably Dutch processed, note 2');
	i.add(250, 'g caster sugar','note 3');
i = new ingredient('Decoration: ','(optional)');
	i.add('Gold dust and gold leaf','note 4');


m = new method('Preparation:');
	m.add('Refrigerate the cake layers for at least 1 hour until well-chilled for easier handling. Trim and frost the cake to a smooth and level finish, then refrigerate for at least 1 hour.');

m = new method('Prepare the Gelatine:');
	m.add('Place the water in a small bowl and sprinkle gelatine powder across the surface. Mix just so all the powder is wet. Leave to bloom for 5 minutes. <note-ref>It will gain a like-rubber consistency.</note-ref>');
	
m = new method('Make the Glaze:');
	m.add('Place the cocoa and water in a medium saucepan, then mix until virtually lump-free. <note-ref>It will become like a paste.</note-ref>');
	m.add('Stir in a splash of cream to the cocoa mix and the mixture will loosen up. Add the remaining cream and sugar, then continue to mix GENLTY to combine. <note-ref>Do not mix vigorously and do not use a whisk.</note-ref>');
	m.add('Heat the glaze on medium high. As soon as it comes to a boil, remove from heat. Add the gelatine lump, then stir GENLTY until it dissolves and the glaze becomes smooth and glossy. <note-ref>Some white foam is ok.</note-ref>');

m = new method('Cool & Strain the Glaze:');
	m.add('Using a shallow bowl and a fine mesh strainer, strain the glaze into the bowl. Pour and position the strainer to the glaze falls the smallest distance possible. <note-ref>If you pour from heigh, it will form bubbles and ruin the mirror finish.</note-ref> Twist the bowl back and forth rapidly between your hands to make any bubbles rise and gather in the center. <note-ref>Bubbles will not burst naturally due to the thick glaze, so they must be removed manually.</note-ref>');
	m.add('To remove any bubbles, you can either prick them one by one, or lightly pass a blow torch accross the surface, which will instantly make them burst.');
	m.add('Cover with cling wrap, pressing the cling wrap onto the surface of the glaze to prevent skin from forming. Cool on the counter for 2 hours until it reaches 30&deg;C. <note-ref>See note 5 to store.</note-ref>');
	m.add('Just before pouring over the cake, strain the glaze into a jug. As before, tilt the jug and strainer as you pour to minimise the distance the glaze falls.');
	
m = new method('Apply the Glaze:');
	m.add('Remove the cake from the fridge and transfer to a rack. <note-ref>See note 6.</note-ref> Place the rack on a tray to catch excess glaze.');
	m.add('Starting at the center, pour the glaze on, moving in an expanding spiral gradually towards the outer edge of the cake. The glaze should spread accross the surface and drap down the sides. <note-ref>For the most perfect surface, try to do it in one motion without breaking the pour. Pour with confidence in a thick stream rather than a thin drizzle, or it may set too quickly and leave drips.</note-ref>');
		m.active.append(helper('https:/player.vimeo.com/video/473702442?autoplay=1&loop&background=1','video'));
	m.add('Ensure all the sides are fully coated. <note-ref>If not, quickly do a little pour down the sides to coat the naked patches.</note-ref>');
	m.add('Before the mirror glaze sets, move the cake to a cake platter.');
	m.add('Use the excess glaze on the tray and in the jug to fill gaps and tears, then smooth over with a warm pallet knife. <note-ref>Either slightly warm with a blow torch or dip into warm water and wipe dry.</note-ref>');
	
m = new method('To Slice Cleanly:');
	m.add('Fill a jug with warm tap water. Dip the knife in, then wipe dry and make one slice into the cake. Clean, dip, and dry the knife before each slice to get perfectly cut layers.');
	
n = new notes();
	n.add('Pure cream is best and most classic, but it works just fine with thickened cream too (the glaze is a wee bit thicker, but it’s really not a problem).');
		n.write('DO NOT use light or low fat cream, cooking cream or long-life cream (ie. shelf-stable).');
	n.add('Dutch processed cocoa powder has a more intense chocolate flavour and colour, but is slightly more expensive. I recommend it for the best, most luxurious results. But the recipe works 100% perfectly with regular cocoa powder too.');
	n.add('Caster sugar is best because the grains are smaller so you can be sure it will melt quickly. Regular white sugar is fine too but just double-check to ensure it’s fully melted before adding the gelatine.');
	n.add('Both gold dust and gold leaf are found in the baking aisle of Coles and Woolworths in Australia. Both totally edible!');
	n.add('To make the glaze ahead and store, cover with cling wrap contacting the surface, cool for 30 minutes on the counter. Then refrigerate overnight or freeze. If you freeze it, thaw first before reheating. Then reheat 30 seconds in the microwave on medium, gently stirring / breaking up jelly lumps. Microwave another 20 seconds, stir again, then in 15 second increments until it is liquid again. Reheating mirror glaze WILL create bubbles, so be sure to do the Bubble Check by twisting the bowl back and forth quickly between your hands (described in Instructions).');
	n.add('Use 2 x large palette or kitchen knives to move the cake after frosting / glazing. Slide them under the cake, lift and transfer. Then use a butter knife to slide the palette knives out without disturbing the ganache or mirror glaze');
		n.active.append(helper('https:/player.vimeo.com/video/473702385?autoplay=1&loop&background=1','video'));
	n.add('The glazed cake can remain on the counter if the room temperature is 22°F/72°F or lower (mirror glaze melts when too warm). Otherwise, refrigerate – you don’t need to cover an uncut cake because the mirror glaze seals it!');
	n.add('The Mirror Glaze will remain shiny and sparkly for days – unlike ones made with condensed milk which lose their shine after a day or so.');

n = new nutrition();
	n.energy.cals = 645;
	n.carbs.g = 5;
	n.protein.g = 3;
	n.fat.g = 6;
	n.sfat.g = 4;
	n.chol.mg = 15;
	n.Na.mg = 9;
	n.K.mg = 122;
	n.fibre.g = 3;
	n.sugar.g = 1;
	n.vitA.IU = 194;
	n.vitC.mg = 0.1;
	n.Ca.mg = 19;
	n.Fe.mg = 1;
n.show();


