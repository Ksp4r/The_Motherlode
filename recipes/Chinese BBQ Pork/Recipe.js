const recipeData = {"title":"Chinese BBQ Pork","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chinese BBQ Pork`,`Main`,`Your favourite Chinese barbecue pork made at home! Slow cooked so it’s juicy on the inside with the most incredible sticky glaze, this is finger licking’ good!`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '1, ' hr 30 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(1.5, ' tbsp brown sugar<note-ref>, white also ok');
	i.add(0.25, ' cup honey');
	i.add(0.25, ' cup hoisin sauce');
	i.add(2, ' tbsp light soy sauce<note-ref>, Note 1');
	i.add(1, ' tbsp soy sauce<note-ref>, Note 1');
	i.add(1, ' tsp Chinese five spice powder<note-ref>, Note 2');
	i.add(1, ' tbsp vegetable/canola oil<note-ref>, or other neutral flavoured oil.');
	i.add(2, ' tsp red food colouring<note-ref>, optional, Note 3');
	i.add(1500, 'g pork scotch fillet<note-ref>, or pork shoulder, Note 3');
	i.add(2, ' tbsp extra honey');

m = new method('Marinate Pork:');
	m.add('Cut pork in half to make two long strips.<note-ref> Note 4');
	m.add('Mix Marinade ingredients in a bowl. Place the pork and Marinade in a stain proof container or ziplock bag. Marinate 24-48 hours in the fridge.<note-ref> 3 hours is the bare minimum.');

m = new method('To Roast:');
	m.add('Preheat oven to 160&deg;C. Line a tray with foil and place a rack on top.<note-ref> recommended but not critical.');
	m.add('Remove pork from the marinade and set marinade aside. Place pork on rack and roast for 30 minutes. Meanwhile, pour reserved marinade in a saucepan. Mix Extra Honey into marinade. Bring to simmer over medium high and cook for 2 minutes until syrupy. Remove from heat.');
	m.add('Remove pork from oven. Dab marinade all over, then turn. Baste then roast for a further 30 minutes.');
	m.add('Remove pork from oven. Brush with marinade again, then turn, brush with marinade and roast for a further 20 minutes. If charring too quickly, cover with foil.');
	m.add('Baste again on surface then bake for a further 10 minutes until caramelised and sticky. Meat should be tender but not falling apart, like with pulled pork. Allow to rest for 10 minutes before slicing. Serve with rice and steamed Chinese greens.');

n = new notes();
	n.add('The light soy sauce adds a touch more salt to the marinade, the balance I like. But it’s fine to use all light soy sauce, or all ordinary soy sauce. Do not use dark soy sauce (flavour is too intense).');
	n.add('Chinese five spice powder (a mix of spices) - find it in the herb and spice section of supermarkets and it isn’t any more expensive than other spices, very common nowadays. You can substitute the Chinese five spice powder with 1 tbsp extra hoisin sauce BUT you should reduce the sugar to 1 tsp, otherwise it will be too sweet.');
	n.add('Red food colouring makes the pork red, like you get at the Chinese barbecue shop. This is optional. Authentic Char Siu uses red bean curd for colouring and a touch of flavour - it can be found at Asian stores, use about 2 tbsp of the liquid and no red food colouring. I use the marinade in this recipe more frequently than the authentic version, because I can get all the ingredients at the supermarket and it has a slightly more intense flavour - makes up for absence of charcoal in this home version.');
	n.add('I used to make this with pork tenderloin (Note 6) but I’ve moved to scotch fillet roast and pork shoulder because they are ideal for longer cooking to get amazing caramelisation and the pork is incredibly juicy inside. Scotch fillet is also known as Pork Neck, Pork Collar or Pork Neck Collar. This is what Chinese BBQ shops in Australia use. Pork shoulder is also ideal - beautifully juicy.  If using pork shoulder, using boneless, skinless and trim off most of the thick layer of fat on the surface. Then cut into long thin pieces, like pictured in post with the scotch fillet. The meat will buckle and twist more when cooked because the meat is more sinewy. Flavour is excellent! Some people also make this using pork belly but I find that too oily for my taste for this particular recipe. It doesn’t really matter which way you cut it, horizontal or straight down the middle. If you have a thick piece of pork, cut in half horizontally to make two long, flat, thin pieces. If it’s not that thick, just cut it straight down the middle.');
	n.add('<strong>Pork tenderloin cooking directions:</strong> Roast at 180&deg;C for 25 minutes or until the internal temperature is 65-70&deg;C. Around halfway through roasting, baste generously with the reserved Marinade. Sort of dab it on so you get as much Marinade on the pork as possible - this is key for getting the thick, glossy glaze. Then flick to broiler/grill on high and broil for a few minutes until surface is charred and glossy, basting once or twice.');
	n.add('I continue to eat it for days, but also freeze excess. Char Siu is also used in Singapore Noodles, Chinese Fried Rice and is also terrific served on Chinese Noodle Soup.');

n = new nutrition();
	n.energy = '438cal';
	n.protein.v = '48g';
	n.fat.v = '17g';
	n.sfat.v = '5g';
	n.chol.v = '150mg';
	n.carbs.v = '20g';
	n.sugar.v = '18g';
	n.fibre.v = '1g';
	n.Fe.v = '4mg';
	n.Na.v = '852mg';
	n.K.v = '897mg';
	n.Ca.v = '45mg';
	n.vitC.v = '1mg';
n.show();
	


