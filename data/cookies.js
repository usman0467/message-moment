import parse from 'html-react-parser'

const cookies = [
    {
        heading: 'Strictly necessary cookies',
        description: 'These cookies are essential for the proper functioning of this website. Without these cookies, the website would not work properly.',
    },
    {
        heading: 'Performance and Analytics cookies',
        description: parse(`
        These cookies allow the website to remember the choices you have made in the past. <br /> <br />
        <table class="tg dark-text overfl no-scrollbar">
<thead>
  <tr>
    <th class="tg-1sny overflow-scroll no-scrollbar">Name</th>
    <th class="tg-1sny overflow-scroll no-scrollbar">Domain</th>
    <th class="tg-1sny overflow-scroll no-scrollbar">Expiration</th>
    <th class="tg-1sny overflow-scroll no-scrollbar">Description</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td class="tg-73oq overflow-scroll no-scrollbar">^_ga</td>
    <td class="tg-73oq overflow-scroll no-scrollbar">google.com</td>
    <td class="tg-73oq overflow-scroll no-scrollbar">2 years</td>
    <td class="tg-73oq overflow-scroll no-scrollbar">description ...</td>
  </tr>
  <tr>
    <td class="tg-73oq overflow-scroll no-scrollbar">_gid</td>
    <td class="tg-73oq overflow-scroll no-scrollbar">google.com</td>
    <td class="tg-73oq overflow-scroll no-scrollbar">1 day</td>
    <td class="tg-73oq overflow-scroll no-scrollbar">description ...</td>
  </tr>
</tbody>
</table>
        `),
    },
    {
        heading: 'Advertisement and Targeting cookies',
        description: 'These cookies collect information about how you use the website, which pages you visited and which links you clicked on. All of the data is anonymized and cannot be used to identify you.',
    },
]

export default cookies;