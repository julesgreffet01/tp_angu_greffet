export function setback(actualPath: string): void {
  const backPages = getbackPage()
  backPages.push(actualPath);
  if(backPages.length == 3) {
    backPages.splice(0, 1);
  }

  localStorage.setItem('backPage', JSON.stringify(backPages));
}

function getbackPage(): string[]{
  const raw = localStorage.getItem('backPage');
  if (!raw) {
    return [];
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    console.error("Error JSON dans localStorage :", e);
    return [];
  }
}

export function handleBack(router: any): void {
  const backPage = getbackPage();
  if (backPage) {
   const page =  backPage[backPage.length - 2];
    router.navigate([page]);
  } else {
    router.navigate(["/"]);
  }
}
