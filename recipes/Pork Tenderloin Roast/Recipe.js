const recipeData = {"title":"Pork Tenderloin Roast","version":"2.4.0","type":"Main","meal":["Main"],"style":[],"diet":["Gluten Free","Nut Free","Lactose Free"],"hero":["Pork Tenderloin"],"keyword":[]}

//Version 2.4.0






h = new header(`Pork Tenderloin Roast`,`Main`);
	h.add('This roasted pork tenderloin is rich with holiday flavor. Incredibly tender, juicy and delicious. The best baked pork tenderloin recipe ever!');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','40 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Eatwell 101');

i = new ingredient();
	i.add(2, ' pork tenderloins');
	i.add(1, ' + 1 tbsp olive oil','separated');
	i.add(1, ' tsp sweet paprika');
	i.add(1, ' tsp garlic powder');
	i.add(0.5, ' tsp onion powder');
	i.add(0.5, ' tsp dried thyme');
	i.add(0.5, ' tsp dried rosemary');
	i.add('Salt and ground pepper','to taste');
	i.add(4, ' cloves garlic','minced');
	i.add(0.25, ' cup honey');
	i.add(1, ' tbsp Sriracha','or any prefered hot sauce');
	i.add(3, ' tbsp low-sodium soy sauce');
	i.add(1, ' tbsp dijon mustard');

i = new ingredient('To Serve:');
	i.add('Rosemary','optional');
	i.add('Orange slices','optional');

m = new method();
	m.add('Preheat the oven to 190&deg;C. Line a baking tray with aluminium foil or baking paper.');
	m.add('Pat dry the tenderloin with paper towels. In a small bowl, combine the paprika, garlic powder, thyme, rosemary, salt and pepper. Rub the spice mix all over the tenderloin.');
	m.add('In a skillet, heat 1 tablespoon olive oil over medium heat and sear the pork tenderloins for about 3 - 5 minutes per side until browned. Transfer the pork tenderloins to the prepared baking dish.');
	m.add('In a bowl, combine garlic, honey, soy sauce, mustard, Sriracha and oil. Whisk until well combined. Brush this mixture over the pork tenderloins. <note-ref>Keep some of the mixture for serving.</note-ref> Roast the pork tenderloins for 15 minutes then remove them from the oven.');
	m.add('Tent a piece of foil over the pork tenderloins so the top doesn’t burn, but the inside continues to cook. Put back in the oven and continue to cook for 15 more minutes, or until the internal temperature of the pork loin reaches 62&deg;C. <note-ref>Use an Instant Read Thermometer to check for doneness.</note-ref>');
	m.add('Remove the baking dish from the oven and loosely cover the meat with foil. Allow to rest for 10 minutes.');
	m.add('Slice the roasted pork tenderloins and serve, garnished with rosemary, orange slices, and the reserved glaze on the side. Enjoy!');

n = new notes();
	n.add('User Comments:');
		n.sub('I wanted to make note since no one else did but we grilled this and it came out great. Followed all the directions but instead of sear/bake, just put on the grill until it was done. Probably took 20-30 minutes until it was cooked through. We split the sauce to baste some and keep some on the side to pour over.');
		n.sub('Excellent recipe. Used bourbon maple syrup instead of honey, Spike seasoning and a bit of whiskey vinegar.  Roasted with thermometer exactly as directed.  Perfect!');
			n.sublist.setAttribute('class','quote');

n = new nutrition();
	n.energy.cals = 302.97;
	n.fat.g = 11.46;
	n.protein.g = 39.11;
	n.carbs.g = 10.12;
	n.sfat.g = 1.66;
	n.sugar.g = 4.74;
	n.chol.mg = 109.42;
	n.Na.mg = 196.81;
	n.K.mg = 914.73;
	n.fibre.g = 1;
n.show();


