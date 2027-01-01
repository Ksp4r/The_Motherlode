const recipeData = {"title":"Fish Pie with Pecan Crumble","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Fish Pie with Pecan Crumble`,`Main`,``);

i = new info('Prep Time', '10 min');

 i = new info('Cook Time', '1, ' hr');

 i = new serving('Yield', 6, 'Serves');

 i = new info('Derivative', 'Annie Bell

i = new ingredient('');
i.add(1, ' tbsp extra virgin olive oil');
i.add(1, ' small dried chilli<note-ref>, finely chopped</note-ref>');
i.add(4, ' clvoes garlic<note-ref>, finely chopped</note-ref>');
i.add(2, ' bulbs fennel<note-ref>, green shoots and tough outer sheath discarded, diced</note-ref>');
i.add(800, 'g tinned chopped tomatoes');
i.add(3, ' tbsp fresh flat leaf parsley<note-ref>, coarsely chopped, extra to serve</note-ref>');
i.add('Sea salt and ground black pepper');
i.add(600, 'g skinless salmon fillets<note-ref>, 3-4cm pieces</note-ref>');
i.add(200, 'g butter beans<note-ref>drained and rinsed</note-ref>');

i = new ingredient('For the Crumble:');
i.add(30, 'g pecans');
i.add(30, 'g ground almonds');
i.add(30, 'g rolled oats');
i.add(30, 'g unsalted butter<note-ref>, chilled and diced</note-ref>');

m = new method('');
m.add('Heat the olive oil in a medium saucepan over a medium heat, add the chilli and garlic. Moments later add the fennel and fry for several minutes until translucent and softened slightly. Add the tomatoes, parsley and some seasoning, bring to a simmer and cook for 25-30 minutes, stirring occasionally, until you have a thick sauce.');
m.add('Heat a large non-stick frying pan over a high heat, season the salmon and briefly sear it, half at a time, to lightly colour on all sides. Gently fold the salmon and butter beans into the sauce, discarding any liquid given out by the fish, and transfer the mixture to a shallow ovenproof dish<note-ref>, approximately 20 x 30cm</note-ref>. The filling can be prepared a couple of hours in advance, in which case cover and set aside in a cool place.');
m.add('For the crumble, whizz the pecans until finely chopped in a food processor, then add the ground almonds, oats, butter and a little seasoning and briefly whizz until the crumbs start to hold together in nibs. This can also be made in advance, and chilled.');
m.add('Preheat the oven to 210&deg;C. Scatter the crumble over the pie base and bake for about 30 minutes until the crumble is lightly golden. Serve scattered with extra parsley.');

n = new nutrition();
n.energy = '372kcal';
n.protein.v = '27g';
n.fat.v = '20g';
n.sfat.v = '4g';
n.chol.v = '66mg';
n.carbs.v = '25g';
n.sugar.v = '5g';
n.fibre.v = '8g';
n.Fe.v = '4mg';
n.Na.v = '279mg';
n.K.v = '1,316mg';
n.Ca.v = '122mg';
n.vitA.v = '668IU';
n.vitC.v = '36mg';
n.show();



