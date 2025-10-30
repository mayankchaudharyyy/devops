  import logo from './assets/img.jpg';
import './App.css';
function App(){


  return (
    <>
    <div className='css1'>
      

      <div>
  
        <h1>hii</h1>
 
         
 
        <p>Name: Mayank chaudhary </p>
        <p>Address:Phagwara</p>
        <p>Email:mayankchaudhary7289@gmail.com </p>
        <p>Phone:9870790554</p>
      </div>

      <img src={logo} alt="" class="img"/>
    </div>

    <div className='career'>
      <b>Career Ojective</b>
      <p>3rd Year CS Undergrad with a focus on full-stack development. Proficient in modern web stacks, Java & C++. Eager to contribute to real-world software projects.
</p>
    </div>
     
     <div>
<b style={{marginLeft:'220px'}}>Educational Qualification</b>
        <table className="info-table">
        <thead>
          <tr>
            <th>Degree</th>
            <th>Year</th>
            
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Btech - Cse </td>
            <td>2023-27</td>
          </tr>
          <tr>
            <td>Senior Secondary</td>
            <td>2022-23</td>
          </tr>
          <tr>
            <td>Secondary</td>
            <td>2020-21</td>
          </tr>
        </tbody>
      </table>
     </div>
      <div className='li'>
        <h1>skills</h1>
        <ol>
          <li>React js</li>
          <li>Java</li>
          <li>C++</li>
          <li>Node js</li>
          <li>Javascript</li>
          
        </ol>
      </div>
    </>
  )
}

export default App;