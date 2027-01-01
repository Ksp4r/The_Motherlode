const recipeData = {"title":"Parmesan Chicken with Creamy Basil Dressing","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





new header(`Parmesan Chicken with Creamy Basil Dressing`,`Main`,`"This is one of my favourite dinner party recipes. it’s totally delicious." - Gail Carcano.`);

i = new info('Prep Time', '20 min');

 i = new info('Cook Time', '20 min');

 i = new serving('Yield', 4, 'Serves');

 i = new info('Derivative', 'Australian Good Food - May 2010

i = new ingredient('');
i.add(3, ' rashers rindless bacon<note-ref>finely chopped');
i.add(1, ' cup fresh breadcrumbs');
i.add(1/3, ' cup parmesan<note-ref>grated');
i.add(2, ' tbsp flat leaf parsley<note-ref>finely chopped');
i.add(70, 'g butter<note-ref>melted');
i.add(2, ' cloves garlic<note-ref>crushed');
i.add(1, ' tsp Worcestershire sauce');
i.add(0.5, ' tsp mustard powder');
i.add(4, ' chicken breast fillets<note-ref>~170g each');
i.add('Salad greens<note-ref>to serve');

i = new ingredient('Creamy Basil Dressing:');
i.add(2/3, ' cup basil<note-ref>finely chopped');
i.add(1/3, ' cup light cream');
i.add(1, ' tbsp olive oil');
i.add(3, ' tsp malt vinegar');
i.add(3, ' tsp red wine vinegar');
i.add(1, ' clove garlic<note-ref>crushed');

m = new method('');
m.add('Preaheat the oven to 200&deg;C (180&deg;C fan forced). Cook the bacon in a pan on high for 3 minutes, until crisp. Mix with the breadcrumbs, parmesan and parsley.');
m.add('Combine the butter, garlic, Worcestershire sauce and mustard powder in a shallow bowl. Add the chicken and turn to coat. Transfer to a baking dish. Press the breadcrumb mixture over the tops of the chicken fillets. Bake for 12-15 minutes, until the chicken is cooked and the breadcrumbs are golden, then rest for 5 minutes.');
m.add('Meanwhile, combine all creamy basil dressing ingredients in a small saucepan on high. Bring to a boil, reduce the heat to low and simmer for 2-3 minutes, until thickened slightly.');
m.add('Divide the chicken between plates and drizzle with the basil dressing. Serve with salad greens.');

n = new nutrition();
n.energy = '2,278kJ';
n.protein.v = '51g';
n.fat.v = '32g';
n.sfat.v = '16g';
n.carbs.v = '14g';
n.sugar.v = '2g';
n.fibre.v = '1g';
n.Na.v = '915mg';
n.show();
>



