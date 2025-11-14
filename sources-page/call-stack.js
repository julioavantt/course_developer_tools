function fn3() {
  return 3;
}

function fn2() {
  return fn3();
}

function fn1() {
  return fn2();
}

fn1();
