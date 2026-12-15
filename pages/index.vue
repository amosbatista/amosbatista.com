<template>
  <div class="main">
    

    <RouterLink to="/development" class="home-big-link left content">
      Desenvolvimento de sistemas
    </RouterLink>
    <div class="home-divisor"></div>
    <RouterLink to="/creation" class="home-big-link right content">
      Audiovisual
    </RouterLink>
    

    <div class="home-centererd-content">
      <h1>amosbatista.com</h1>
      <a
        class="home-email-link"
        href="mailto:amos.silva@gmail.com"
        aria-label="Enviar e-mail para Amós Batista"
        title="E-mail"
      >
        <EmailIcon />
      </a>
      <a
        class="home-linkedin-link"
        href="https://www.linkedin.com/in/amosbatista/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn de Amós Batista"
        title="LinkedIn"
      >
        <LinkedInIcon />
      </a>
    </div>

      
    
  </div>
</template>

<style>
  body {
    background-color: black;
  }
  .main{
    display: flex;
    flex-direction: row;
    
    justify-content: center;
    align-items: center;
    height: 90vh;
  }
  .home-big-link {
    width: 45.5vw;
    height: 100%;
    position: relative;
    padding: 10px;
  }
  .home-divisor {
    width: 5px;
    height: 100%;
    background-color: white;
  }

  .content{
      font-size: 500%;
      font-weight: 800;
      word-break: break-all;
      text-decoration: none;
      color: white;

      &:visited {
        text-decoration: none;
      }
    }
  .home-centererd-content{
    position: absolute;
    background-color: black;
    padding: 10px;
    border-radius: 100px;
    text-align: center;
    max-width: 150px;
    color: white;
    border: 1px solid white;
    
    h1 {
      word-break: break-all;
      font-weight: 800;
      font-size: 85%;
    }
  }
  .home-email-link,
  .home-linkedin-link {
    display: inline-flex;
    padding: 4px;
    color: white;
    border-radius: 4px;
  }
  .home-email-link:hover,
  .home-email-link:focus-visible {
    color: #b54708;
  }
  .home-linkedin-link:hover,
  .home-linkedin-link:focus-visible {
    color: #0a66c2;
  }
  
</style>
