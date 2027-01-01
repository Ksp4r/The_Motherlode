const recipeData = {"title":"Pea & Ham Soup","version":"2.3.1","type":"Main","meal":["Main","Soup"],"style":[],"diet":["Lactose Free","Nut Free"],"hero":["Ham Hock"],"keyword":["Slow Cooker","Simple","All in One"]}

//Version 2.3.1






h = new header(`Pea & Ham Soup`,`Main`);
	h.add('This is a fabulous "throw it all in the slow cooker" soup. There’s no need to cook the onion separately – it "sautés" itself in the fat from the ham that rises to the surface. Thick, hearty soup broth infused with incredible flavour from the ham! Use leftover ham bone, or purchase a ham hock.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '10 hrs');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(500, 'g dried split peas','note 1');
	i.add(1500, 'g ham hock','note 2');
	i.add(0.25, ' tsp salt');
	i.add(0.75, ' tsp black pepper');
	i.add(2, ' cloves garlic','minced');
	i.add(2, ' bay leaves');
	i.add(1, ' onion','finely chopped');
	i.add(1, ' carrot','peeled and finely chopped');
	i.add(2, ' sticks celery','finely chopped');
	i.add(2000, 'ml water');
	i.add('Parsley','to garnish, finely chopped');
	i.add('Crusty bread','to serve');

m = new method();
	m.add('Place peas in slow cooker, push ham in. Scatter all ingredients around the ham bone, then pour over water.');
	m.add('Slow cook 8 to 10 hours on LOW or 6 hours on HIGH. <note-ref>Or 2.5 hours on low on stove, 1 h – 1 hr 20 min pressure cooker/Instant Pot on HIGH.</note-ref>');
	m.add('Remove ham bone, shred ham meat. Discard bone and fatty skin.');
	m.add('Remove bay leaves. Use a stick blender to blitz 2 or 3 times – thickens soup but doesn’t make it completely smooth. <note-ref>My preference. You can blend completely if you want.</note-ref>');
	m.add('Return ham into slow cooker, stir. Taste and add more salt if needed. <note-ref>Soup gets lots of salt from ham.</note-ref>');
	m.add('Serve, garnished with parsley, with crusty bread for dunking.');

n = new notes();
	n.add('Split peas are dried peas which split in half during drying process. Smaller size means no soaking required. Doesn’t taste like peas! It’s quite a neutral flavour, a bit earthy, very much dominated by the savoury flavour imparted by the ham. ');
		n.write('Sold in packets should be clean ie picked through, and are fine to use without rinsing. But if I bought them at the markets out of sacks, then I would rinse.');
	n.add('Bacon and ham hocks can be purchased over some deli counters or vac packed. They are great because they’re intended for this purpose so they’re super meaty and full of smokey flavour.');
		n.write('If you can’t find a hock at least 1kg, or if your leftover ham bone is really naked, then buy a chunk of ham, chop it into ~5cm pieces and throw that in with the bone to impart flavour into soup and for shredding later.');
		n.write('If your soup is lacking in flavour due to the small size of your ham bone and you don’t have extra ham, add in a sprinkle of chicken bouillon to give it a flavour boost. I do this when I open a ham bone given to me by friends only find it’s completely naked and devoid of meat!!');
	n.add('Freezes 100% perfectly! I would freeze for 3 months to err on the side of caution, but I’m sure even longer is fine. Fridge for 4 to 5 days.');

n = new nutrition();
	n.serve = '2 cups';
	n.energy.cals = 509l;
	n.carbs.g = 54;
	n.protein.g = 39;
	n.fat.g = 16;
	n.sfat.g = 6;
	n.chol.mg = 78;
	n.Na.mg = 296;
	n.K.mg = 1114;
	n.fibre.g = 22;
	n.sugar.g = 8;
	n.vitA.IU = 1823;
	n.vitC.mg = 4;
	n.Ca.mg = 78;
	n.Fe.mg = 5;
n.show();


