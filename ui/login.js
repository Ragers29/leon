    const phoneLoginBtn = document.getElementById('phoneLoginBtn');
    const emailLoginBtn = document.getElementById('emailLoginBtn');
    const loginFormBody = document.getElementById('loginFormBody');

    phoneLoginBtn.onclick = function() {
      phoneLoginBtn.classList.add('active');
      emailLoginBtn.classList.remove('active');
      loginFormBody.innerHTML = `
        <tr>
          <td class="form-label"><label for="phone">手机号</label></td>
          <td style="display:flex;align-items:center;">
            <select id="country-code" name="country-code" class="country-code-select">
              <option value="86" selected>+86</option>
              <option value="53">+53</option>
              <option value="357">+357</option>
              <option value="420">+420</option>
              <option value="45">+45</option>
              <option value="253">+253</option>
              <option value="1767">+1767</option>
              <option value="1809">+1809</option>
            </select>
            <input type="tel" id="phone" name="phone" placeholder="请输入手机号" required style="flex:1;min-width:120px">
          </td>
        </tr>
        <tr>
          <td class="form-label"><label for="password">密码</label></td>
          <td><input type="password" id="password" name="password" placeholder="请输入密码" required></td>
        </tr>
      `;
    };

    emailLoginBtn.onclick = function() {
      emailLoginBtn.classList.add('active');
      phoneLoginBtn.classList.remove('active');
      loginFormBody.innerHTML = `
        <tr>
          <td class="form-label"><label for="email">邮箱</label></td>
          <td><input type="email" id="email" name="email" placeholder="请输入邮箱" required></td>
        </tr>
        <tr>
          <td class="form-label"><label for="password">密码</label></td>
          <td><input type="password" id="password" name="password" placeholder="请输入密码" required></td>
        </tr>
      `;
    };