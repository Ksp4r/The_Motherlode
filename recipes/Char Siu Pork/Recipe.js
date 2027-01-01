const recipeData = {"title":"Char Siu Pork","version":"3.0.0","type":"Main","meal":["Main"],"style":["Chinese"],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






{let h = new header(`Char Siu Pork`);
	h.add(`Recipe video above. Your favourite Chinese barbecue pork made at home! Slow cooked so it's juicy on the inside with the most incredible sticky glaze, this is finger licking' good!`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','5 min');}

{let i = new info('Marinate Time','48 hrs');}

{let i = new info('Cook Time','1 hr 30 min');}

{let s = new serving('Yield', 6, 'Serves');}

{let i = new info('Derivative',`RecipeTin Eats`);}

{let i = new ingredient('Marinade:');
	i.add(1.5, ' tbsp brown sugar','or white');
	i.add(85, 'g honey');
	i.add(0.25, ' cup hoisin sauce');
	i.add(2, ' tbsp light soy sauce','or all purpose, note 1');
	i.add(1, ' tbsp soy sauce','or light, note 1');
	i.add(1, ' tsp Chinese five spice powder','note 2');
	i.add(1, ' tbsp vegetable oil','or other neutural flavoured oil');
	i.add(2, ' tsp red food colouring','optional, note 3');
i = new ingredient('Cooking:');
	i.add(1500, 'g pork scotch fillet','or pork shoulder, note 4');
	i.add(2, ' tbsp honey');
}

{let m = new method('Marinate:');
	m.add(`Cut the pork in half to make two long strips. <note-ref>Note 4.</note-ref>`);
	m.add(`Mix the marinade ingredients in a bowl.`);
	m.add(`Place the pork and marinade in a stain proof container or ziplock bag. Marinate for 24 - 48 hours in the fridge. <note-ref>3 hrs minimum.</note-ref>`);
m = new method('Roast:');
	m.add(`Preheat the oven to 160&deg;C. Line a tray with foil and place a rack on top. <note-ref>Recommended but not critical.</note-ref>`, 4);
	m.add(`Remove the pork from the marinade and place on the rack. <note-ref>Save the marinade.</note-ref> Roast for 30 minutes.`);
	m.add(`Meanwhile, pour the reserved marinade in a saucepan and mix in the extra honey. Bring to a simmer over medium-high heat and cook for 2 minutes until syrupy. Remove from heat.`);
	m.add(`Remove the pork from the oven. Dab the marinade all over, then turn. Baste, then roast for a further 30 minutes.`);
	m.add(`Remove the pork from the oven. Brush with marinade again, then turn, brush with marinade and roast for a further 20 minutes. <note-ref> If charring too quickly, cover with foil.</note-ref>`);
	m.add(`Baste again then bake for a further 10 minutes until caramelised and sticky. <note-ref>The meat should be tender, but not fall apart, like with pulled pork.</note-ref> Allow to rest for 10 minutes before slicing.`);
	m.add(`Serve with rice and steamed chinese greens.`);
}

{let n = new notes();
	n.add(`The light soy sauce adds a touch more salt to the marinade, but it's fine to use all purpose soy sauce, or all light soy sauce. Do not use dark soy sauce, as the flavour is too intense.`);
	n.add(`You can substitute Chinese five spice by doubling the hoisin sauce BUT you should recuce the sugar to ${measure(1, 'i')} tsp, otherwise it will be too sweet.`);
	n.add(`Use red food colouring to make the pork red, like you get at the Chinese barbecue shop. This is optional. Authentic Char Siu uses red bean curd for colouring and a touch of flavour – it can be found at Asian stores, use about ${measure(2,'i')} tbsp of the liquid and no red food colouring.`);
	n.add(`I used to make this with pork tenderloin but I’ve moved to scotch fillet roast and pork shoulder because they are ideal for longer cooking to get amazing caramelisation and the pork is incredibly juicy inside. Scotch fillet is also known as Pork Neck, Pork Collar or Pork Neck Collar. This is what Chinese BBQ shops in Australia use.`);
		n.write(`Pork shoulder is also ideal – beautifully juicy. If using pork shoulder, using boneless, skinless and trim off most of the thick layer of fat on the surface. Then cut into long thin pieces, like pictured in post with the scotch fillet. The meat will buckle and twist more when cooked because the meat is more sinewy. Flavour is excellent!`);
		n.write(`It doesn’t really matter which way you cut it, horizontal or straight down the middle. If you have a thick piece of pork, cut in half horizontally to make two long, flat, thin pieces. If it’s not that thick, just cut it straight down the middle`);
}

{let n = new nutrition();
	n.energy.cals = 438;
	n.carbs.g = 20;
	n.protein.g = 48;
	n.fat.g = 17;
	n.sfat.g = 5;
	n.chol.mg = 150;
	n.Na.mg = 852;
	n.K.mg = 897;
	n.fibre.g = 1;
	n.sugar.g = 18;
	n.vitC.mg = 1;
	n.Ca.mg = 45;
	n.Fe.mg = 4;
	n.show();
}


