const recipeData = {"title":"Greek Marinated Chickpea Salad","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Greek Marinated Chickpea Salad`,`Side`);
	h.add('Chickpea salads can be so bland... but not this one! We’re marinating the chickpeas so they absorb the flavour of the lovely Greek dressing. Mediterranean flavours, bright and fresh,this works as a starch + veg side dish, or main course served with crusty bread or flatbreads for scooping!');
	
i = new info('Prep Time', '10 min');
	
i = new info('Cook Time','30 min');
	
i = new serving('Yield', 8, 'Serves');
	i.add('half as a main');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('');
	i.add(800, 'g chickpeas','well drained, note 1');
i = new ingredient('Dressing / Marinade:');
	i.add(2, ' tbsp red wine vinegar','note 2');
	i.add(5, ' tbsp extra virgin olive oil');
	i.add(1, ' clove garlic','minced');
	i.add(2, ' tsp dried oregano');
	i.add(0.5, ' tsp dijon mustard','or other smooth non-spicy mustard');
	i.add(0.75, ' tsp salt');
	i.add(0.75, ' tsp pepper');
	
i = new ingredient('Quick Pickled Onion: ','(pickling optional, note 3)');
	i.add(0.5, ' red onion','finely sliced');
	i.add(125, 'ml red wine vinegar','note 2');
	i.add(1, ' tsp sugar');
	i.add(0.5, ' tsp salt');
	
i = new ingredient('Salad:');
	i.add(250, 'g cherry / grape tomatoes','halved, or 2 normal tomatoes');
	i.add(3, ' cups spinach','packed, sliced 5mm thick, note 4');
	i.add(100, 'g feta');
	i.add(0.75, ' cup chargrilled peppers','optional, drained and sliced 1cm thick, note 5');
	
m = new method('');
	m.add('Shake the dressing ingredients in a jar to combine.');
	
m = new method('Marinated Chickpeas:');
	m.add('Place chickpeas in a microwaveable bowl. Toss with half the Dressing.');
	m.add('Microwave 1&frac12; minutes, stirring every 30 seconds, until warmed through. <note-ref>No microwave? Just warm the chickpeas in a small saucepan over medium heat.</note-ref>');
	m.add('Set aside 20 minutes to marinate. <note-ref>Warm chickpeas absorb flavour.</note-ref>');
	
m = new method('Quick Pickled Onion:');
	m.add('Mix ingredients in a bowl, set aside 30 minutes until onion is wilted. Drain. <note-ref>Speedy option: microwave for 2 minutes until hot, cool 10 minutes then use.</note-ref>');
	
m = new method('Assemble and Serve:');
	m.add('Place spinach in a big bowl, add marinated chickpeas (including all residual Dressing in the bowl). Add tomatoes, pickled onion and peppers, if using.');
	m.add('Pour over remaining Dressing, toss well. Transfer to serving plate, crumble over feta, serve!');
	
n = new notes();
	n.add('If using dried chickpeas, use 1 cup - once cooked it will be around the amount of chickpeas in 2 x 400g cans. Cook using stove:');
	n.sub('Soak overnight in lots of water. Pick out anything that doesn’t look like chickpeas that floats to the surface.');
	n.sub('Place in a saucepan and cover with 10cm of water. Simmer on medium for 40 - 50 minutes until they are cooked through to your taste (start checking at 30 min, cook times can vary wildly depending on chickpea age).');
	n.sub('Skim off any skin that floats to the surface. Drain and proceed with recipe.');
	n.add('Vinegar can be subbed with lemon juice, white wine vinegar, cider vinegar, sherry or champagne vinegar. Normal white vinegar can also be used but add 1 tbsp extra olive oil.');
	n.add('Pickling is optional, I like it because it adds extra flavour, it flops nicely, it’s cinch to do and I love the colour. You could just use the unpickled onion, or even just a handful of finely sliced green onion.');
	n.add('Any similar leafy greens that can be sliced will work a treat here, like baby spinach, silverbeet, kale.');
	n.write('Cabbage also works - but toss with a bit of dressing and let it wilt for 20 min before using (otherwise it’s a bit pokey and stiff!)');
	n.add('Chargrilled peppers add an extra element of deliciousness. Still delicious without.');
	n.add('Keeps great for 3 days in the fridge - great work lunch option. Also, it’s actually nice when the spinach wilts a bit so unlike most salads, it gets better the longer it’s sitting out, making it an ideal salad for buffets and long leisurely lunches with friends!');
	
n = new nutrition();
	n.energy.cals = 238;
	n.carbs.g = 22;
	n.protein.g = 9;
	n.fat.g = 13;
	n.sfat.g = 3;
	n.chol.mg = 11;
	n.Na.mg = 450;
	n.K.mg = 381;
	n.fibre.g = 6;
	n.sugar.g = 6;
	n.vitA.IU = 1824;
	n.vitC.mg = 27;
	n.Ca.mg = 111;
	n.Fe.mg = 3;
n.show();
	


