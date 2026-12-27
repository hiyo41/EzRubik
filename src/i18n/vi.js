// Từ điển giao diện (Tiếng Việt). en.js có đúng bộ khóa này.
export default {
  code: 'vi',
  name: 'Tiếng Việt',
  meta: { description: 'Khối Rubik 3D tương tác, hướng dẫn giải từng bước cho người mới, tự đọc trạng thái khối sau mỗi nước, và câu chuyện về khối Rubik.' },
  a11y: {
    sections: 'Các mục',
    language: 'Chuyển ngôn ngữ',
    cube: 'Khối Rubik 3D',
    miniCube: 'Khối Rubik nhỏ để thử các nước xoay',
    steps: 'Các bước giải',
    guideCube: 'Khối Rubik minh hoạ theo hướng dẫn',
  },
  nav: { studio: 'Phòng tập', basics: 'Cơ bản', guide: 'Giải', history: 'Câu chuyện' },
  hero: {
    eyebrow: 'Hướng dẫn tương tác',
    title1: 'Giải khối Rubik',
    title2: 'bằng chính đôi tay bạn.',
    sub: 'Xoay khối Rubik 3D ngay trên màn hình, làm theo hướng dẫn tự đọc trạng thái khối sau mỗi nước, và luôn có cách xử lý mỗi khi bạn bí.',
    scramble: 'Xáo trộn',
    solve: 'Giải hộ tôi',
    reset: 'Đặt lại',
    undo: 'Hoàn tác',
  },
  studio: {
    title: 'Phòng tập',
    keyboard: {
      title: 'Bàn phím',
      text: 'Gõ R, L, U, D, F hoặc B để xoay mặt đó theo chiều kim đồng hồ, M, E hoặc S để xoay lớp giữa. Giữ Shift để xoay ngược chiều, và nhấn Backspace để hoàn tác.',
    },
    drag: { title: 'Kéo để nhìn', text: 'Kéo ở vùng trống quanh khối Rubik để xoay khối và nhìn từ mọi phía.' },
    turn: { title: 'Kéo một ô để xoay lớp', text: 'Nhấn vào một ô màu rồi kéo sang ô bên cạnh để xoay lớp đó đúng một lần. Trên điện thoại, dùng các nút xoay phía dưới.' },
    slice: { title: 'Lớp giữa', text: 'Kéo một ô ở hàng hoặc cột giữa của một mặt để xoay lớp nằm giữa hai mặt (M, E, S).' },
    stageHint: 'Kéo một ô để xoay · kéo nền để nhìn quanh',
    autoRotate: 'Tự xoay',
    open: 'Mở phòng mô phỏng',
    home: 'Về trang hướng dẫn',
    pad: { title: 'Nút xoay', hint: 'Chọn chiều xoay, rồi chạm vào một mặt.', cw: 'Thuận chiều kim đồng hồ', ccw: 'Ngược chiều kim đồng hồ', half: 'Xoay nửa vòng' },
    coach: 'Huấn luyện viên',
    status: {
      solved: 'Xong rồi. Giỏi lắm!',
      scrambled: 'Đã xáo trộn. Đến lượt bạn.',
      idle: 'Sẵn sàng khi bạn sẵn sàng.',
      busy: 'Đang giải…',
    },
    moveCount: '{n} nước đi',
  },
  basics: {
    title: 'Kiến thức cơ bản',
    intro: 'Sáu mặt, sáu viên giữa quy định màu, và một bảng ký hiệu ngắn gồm các nước xoay. Chỉ thế thôi là hết khối Rubik.',
    partsTitle: 'Ba loại mảnh ghép',
    parts: [
      { name: 'Viên giữa', text: 'Một ô màu. Các nước xoay mặt không bao giờ làm nó rời khỏi mặt của mình, nên mặt cũng được gọi theo màu của nó: viên giữa trắng luôn nằm đối diện viên giữa vàng.' },
      { name: 'Viên cạnh', text: 'Hai ô màu, tổng cộng 12 viên. Một viên cạnh nằm giữa hai viên giữa.' },
      { name: 'Viên góc', text: 'Ba ô màu, tổng cộng tám viên. Một viên góc nằm giữa ba viên giữa.' },
    ],
    colorsTitle: 'Sáu mặt',
    colorsIntro: 'Hãy cầm khối theo cùng một cách mỗi lần: trắng ở dưới, xanh lá ở trước, vàng ở trên. Khi đó cam nằm bên phải, đỏ bên trái và xanh dương ở phía sau.',
    colors: [
      { name: 'Trắng', face: 'D', full: 'Mặt dưới' },
      { name: 'Vàng', face: 'U', full: 'Mặt trên' },
      { name: 'Xanh lá', face: 'F', full: 'Mặt trước' },
      { name: 'Xanh dương', face: 'B', full: 'Mặt sau' },
      { name: 'Đỏ', face: 'L', full: 'Mặt trái' },
      { name: 'Cam', face: 'R', full: 'Mặt phải' },
    ],
    notationTitle: 'Ngôn ngữ các nước đi',
    notationIntro: "Mỗi chữ cái là một mặt. Xoay mặt đó theo chiều kim đồng hồ như khi bạn nhìn thẳng vào mặt ấy. Dấu phẩy trên đầu (') nghĩa là xoay ngược chiều, còn số 2 nghĩa là xoay hai lần.",
    notation: [
      { code: 'R', text: 'Mặt phải, xoay một phần tư vòng theo chiều kim đồng hồ.' },
      { code: "R'", text: 'Mặt phải, xoay một phần tư vòng ngược chiều kim đồng hồ.' },
      { code: 'R2', text: 'Mặt phải, xoay nửa vòng. Xoay chiều nào cũng được.' },
      { code: 'U', text: 'Mặt trên. Dùng để canh một viên vào đúng chỗ trước khi xoay.' },
      { code: 'F', text: 'Mặt trước, mặt đang hướng về phía bạn.' },
      { code: 'L', text: 'Mặt trái.' },
      { code: 'D', text: 'Mặt dưới.' },
      { code: 'B', text: 'Mặt sau.' },
    ],
    tryTitle: 'Chạm vào một nước đi để xem',
    factsTitle: 'Vì sao nó khó',
    facts: [
      { value: '43 tỷ tỷ', label: 'Trạng thái có thể có. Chỉ một trong đó là đã giải xong.' },
      { value: '20', label: 'Nước đi luôn đủ để giải, từ bất kỳ vị trí nào.' },
      { value: '7', label: 'Bước trong phương pháp cho người mới.' },
      { value: '6', label: 'Phút để học công thức đầu tiên.' },
    ],
  },
  guide: {
    title: 'Từng bước một',
    intro: 'Xáo trộn khối rồi làm theo các bước. Hướng dẫn sẽ nhìn vào khối Rubik của bạn sau mỗi nước và cho biết nước tiếp theo.',
    stepLabel: 'Bước {n} trên {total}',
    goal: 'Mục tiêu',
    algorithm: 'Công thức',
    tipsTitle: 'Bí rồi? Đây là những lỗi thường gặp',
    showMe: 'Chỉ nước tiếp theo',
    playStep: 'Làm hộ tôi cả bước này',
    next: 'Bước tiếp theo',
    solvedTitle: 'Bạn đã giải xong!',
    solvedText: 'Mỗi mặt chỉ còn một màu. Hãy xáo trộn lần nữa và thử mà không cần hướng dẫn.',
    scramble: 'Xáo trộn',
    reset: 'Đặt lại',
    steps: {
      cross: {
        title: 'Tạo chữ thập trắng',
        goal: 'Bốn ô trắng của các viên cạnh nằm quanh viên giữa trắng ở mặt dưới, và ô màu kề bên của mỗi viên khớp với viên giữa của mặt đó.',
        body:
          '<p>Chữ thập trắng gồm bốn viên cạnh, chứ không phải bốn ô màu. Mỗi viên cạnh trắng có thêm một màu thứ hai, và màu đó phải nằm sát viên giữa cùng màu. Ví dụ viên cạnh trắng–xanh lá phải nằm giữa viên giữa trắng và viên giữa xanh lá.</p>' +
          '<p><strong>Cách làm:</strong> tìm một viên cạnh trắng. Viên nằm ở tầng trên với ô trắng hướng lên là trường hợp dễ: xoay mặt trên cho viên đó nằm ngay trên viên giữa trùng với màu thứ hai của nó, rồi xoay mặt bên đó hai lần. Viên cạnh sẽ rơi xuống tầng dưới với ô trắng hướng xuống.</p>' +
          '<p>Viên có ô trắng nằm ở mặt bên cần thêm một hoặc hai nước xoay trước để ô trắng hướng lên. Viên kẹt ở tầng giữa chỉ cần một nước xoay mặt bên để đưa ra. Bước này không có công thức cố định: hãy làm từng viên một, và nếu không chắc thì bấm "Chỉ nước tiếp theo" để hướng dẫn đưa từng nước đi một.</p>',
        alg: "Tự do — không có công thức cố định: mỗi viên cạnh trắng có con đường ngắn nhất của riêng nó.",
        tips: [
          'Nếu viên cạnh ở tầng trên với ô trắng hướng lên → đó là trường hợp dễ. Xoay mặt trên cho viên đó nằm trên đúng viên giữa của màu còn lại, rồi xoay mặt bên đó hai lần.',
          'Nếu viên cạnh ở tầng trên nhưng ô trắng nằm ở mặt bên → viên đó cần thêm một hoặc hai nước xoay trước khi ô trắng hướng lên. Hãy bấm "Chỉ nước tiếp theo" và làm theo từng nước một.',
          'Nếu viên cạnh trắng nằm ở tầng giữa → xoay một lần mặt đang hiện màu thứ hai của viên đó. Viên sẽ được đưa lên tầng trên để bạn canh vị trí.',
          'Nếu viên cạnh trắng ở tầng dưới nhưng ô trắng nằm ở mặt bên → viên đó bị lật ngược. Xoay mặt bên đó hai lần để đưa viên lên tầng trên, rồi đặt lại.',
          'Nếu chữ thập trông đã xong nhưng các màu ở mặt bên bị lệch → xoay mặt dưới. Khi mọi ô màu bên cạnh khớp với viên giữa kề bên, chữ thập mới thật sự hoàn thành.',
          'Nếu bạn cứ làm mất những viên đã đặt → bạn đang xoay một mặt bên ngay dưới viên đã đặt xong ở tầng dưới. Hãy xoay mặt dưới để đưa viên đó ra chỗ khác, xoay mặt bên, rồi xoay mặt dưới trở lại.',
          'Nếu bạn xoay cả khối để với tới một viên → hãy đặt khối trở lại: trắng ở dưới, xanh lá ở trước, vàng ở trên. Hãy xoay các mặt thay vì xoay cả khối, nếu không hướng dẫn sẽ không còn biết bạn đang ở đâu.',
        ],
      },
      corners: {
        title: 'Giải các viên góc trắng',
        goal: 'Cả mặt dưới là màu trắng, và hàng dưới cùng của mọi mặt bên khớp với viên giữa của mặt đó.',
        body:
          '<p>Mỗi viên góc có ba ô màu. Một viên góc trắng thuộc về tầng dưới, nằm giữa hai viên giữa trùng với hai màu còn lại của nó. Ví dụ viên góc trắng–xanh lá–đỏ nằm ở chỗ viên giữa trắng, xanh lá và đỏ gặp nhau.</p>' +
          "<p><strong>Cách làm:</strong> tìm một viên góc trắng ở tầng trên và chỉ xoay mặt trên cho tới khi viên đó nằm ngay trên vị trí cần đặt. Rồi dùng cách lắp ngắn tuỳ theo hướng của ô trắng. Ở vị trí trước-phải: trắng hướng lên → <code>R F R' F' U' R'</code>; trắng hướng sang phải → <code>F R' F' R</code>; trắng hướng ra trước → <code>U R U' R'</code>. Chỉ một lần lắp là viên góc vào đúng chỗ với ô trắng hướng xuống.</p>" +
          "<p>Với vị trí dưới khác, dùng chuỗi tương tự nhưng đổi sang hai mặt bên của vị trí đó. Nếu viên góc trắng đang ở tầng dưới nhưng bị xoay sai hoặc sai vị trí, hãy đưa nó lên bằng ba nước: xoay mặt bên cạnh viên đó, xoay <code>U</code>, rồi xoay mặt bên đó trở lại (ở trước-phải-dưới là <code>R U R'</code>). Viên góc lên tầng trên mà chữ thập vẫn nguyên vẹn, sẵn sàng để canh và lắp lại bình thường.</p>",
        alg: "R F R' F' U' R' (trắng hướng lên), F R' F' R (trắng hướng sang phải) hoặc U R U' R' (trắng hướng ra trước) — một lần lắp cho viên góc nằm trên đúng vị trí của nó, đổi sang hai mặt bên của vị trí cho các góc khác. Đưa viên góc dưới sai chỗ lên bằng mặt bên của nó, U, rồi mặt bên đó trở lại, ví dụ R U R'.",
        tips: [
          'Nếu viên góc không chịu vào chỗ → hãy kiểm tra nó có nằm ngay trên đúng vị trí cần đặt hay không. Canh viên bằng cách xoay mặt trên, không xoay cả khối.',
          'Nếu sau một lần lắp mà viên góc vẫn chưa vào → hãy xem ô trắng đã hướng về đâu trước khi bắt đầu và dùng đúng chuỗi. Trắng hướng lên, sang phải và ra trước mỗi trường hợp có chuỗi riêng.',
          'Nếu viên góc ở tầng trên có ô trắng nằm ở mặt bên → đó là bình thường. Giữ viên đó ngay trên vị trí cần đặt và dùng chuỗi ứng với mặt đang có ô trắng.',
          "Nếu viên góc trắng ở tầng dưới nhưng bị xoay sai hoặc sai vị trí → đưa nó lên bằng ba nước: mặt bên của nó, U, rồi mặt bên đó trở lại (ở trước-phải-dưới là R U R'). Chữ thập vẫn nguyên vẹn.",
          'Nếu mặt trắng trông đã xong nhưng một ô ở hàng dưới của mặt bên bị sai → có hai viên góc bị hoán đổi. Lấy một viên ra, giải viên kia, rồi quay lại với viên này. Bước này chỉ xong khi hàng dưới cùng của mọi mặt bên đều khớp.',
          'Nếu bạn xoay khối để đưa viên góc về phía trước → hãy cầm lại đúng cách: trắng ở dưới, xanh lá ở trước, vàng ở trên. Các chuỗi lắp được viết cho góc nhìn này, nên hãy giữ khối đứng yên.',
          'Nếu một lần lắp không đưa viên góc vào chỗ → bạn đang làm nhầm viên hoặc nhầm trường hợp hướng của ô trắng. Hãy kiểm tra cả hai trước khi thử lại.',
        ],
      },
      middle: {
        title: 'Tầng giữa',
        goal: 'Hai tầng đã giải xong: mặt trắng ở dưới và hai hàng dưới của mọi mặt bên.',
        body:
          '<p>Tầng giữa có bốn viên cạnh, không viên nào có ô màu trắng hoặc vàng. Hãy tìm một viên ở tầng trên. Xoay mặt trên cho ô màu bên của viên đó khớp với viên giữa phía dưới, tạo thành hình chữ T nhỏ dựng đứng.</p>' +
          '<p>Ô màu nằm trên mặt vàng cho biết viên cạnh đi về đâu: sang bên trái hay bên phải chữ T.</p>' +
          "<ol><li>Nếu viên đi sang phải, làm <code>U R U' R' U' F' U F</code>.</li><li>Nếu viên đi sang trái, làm <code>U' L' U L U F U' F'</code>.</li></ol>" +
          '<p>Làm tới khi cả bốn viên vào chỗ. Nếu vị trí cần đặt đang có viên khác, cứ lắp bình thường: viên đúng sẽ vào chỗ còn viên cũ bị đẩy lên tầng trên. Nếu tầng trên không còn viên cạnh giữa nào, hãy làm công thức lắp nhắm vào một vị trí đang kẹt một lần để đẩy viên đó ra. Các viên góc không hề bị đụng tới trong bước này.</p>',
        alg: "U R U' R' U' F' U F — khi viên cạnh đi sang phải. Khi đi sang trái: U' L' U L U F U' F'.",
        tips: [
          'Nếu viên cạnh đã ở tầng giữa nhưng sai vị trí hoặc bị lật ngược → làm công thức lắp nhắm vào vị trí đó một lần để đẩy viên cạnh lên tầng trên, rồi đặt lại cho đúng. Nút chỉ nước tiếp theo sẽ chọn đúng mặt cần xoay.',
          'Nếu không tìm thấy viên nào không có màu trắng hoặc vàng ở tầng trên → cả bốn viên đã ở tầng giữa rồi. Nếu bước chưa xong thì có viên đang sai chỗ: hãy đẩy nó lên bằng công thức lắp nhắm vào vị trí đó, rồi làm lại từ đầu với nó.',
          'Nếu viên vào sai bên → bạn đã chọn trái/phải quá sớm. Nhìn ô màu trên mặt vàng: nó cho biết viên cạnh cần nằm sát viên giữa nào. Lấy viên ra và dùng công thức còn lại.',
          'Nếu mặt trắng bị tách rời → một nước xoay mặt bên sai chiều. Hãy bấm Hoàn tác và đi chậm lại, mỗi lần một ký tự.',
          'Nếu ô màu bên không khớp với viên giữa nào → chỉ xoay mặt trên mà thôi. Xoay mặt bên lúc này sẽ phá hỏng những tầng bạn đã giải.',
          'Nếu khối Rubik bị xoay lệch trong tay → hãy cầm lại đúng cách: trắng ở dưới, xanh lá ở trước, vàng ở trên. Công thức chỉ có tác dụng từ góc nhìn này.',
          'Nếu cùng một viên cứ quay trở lại → nó đang vào sai chỗ hoặc sai chiều. Hãy kiểm tra cả hai màu của viên với hai viên giữa mà nó phải nằm giữa.',
        ],
      },
      ollEdges: {
        title: 'Tạo chữ thập vàng',
        goal: 'Mặt vàng có chữ thập: cả bốn ô màu trên các viên cạnh của mặt này đều màu vàng. Các ô màu ở mặt bên chưa cần quan tâm.',
        body:
          '<p>Bước này không giải gì cả, chỉ lật các ô màu mà thôi. Hãy chỉ nhìn các ô vàng trên các viên cạnh ở mặt vàng. Chúng tạo thành một trong bốn hình: chấm (không có ô vàng nào), chữ L (hai ô cạnh nhau), đường thẳng hoặc chữ thập.</p>' +
          "<p>Có hai chuỗi sáu nước để lật: <code>F R U R' U' F'</code> và chuỗi ngược của nó <code>F U R U' R' F'</code>. Chỉ xoay mặt vàng để canh hình cho chuỗi — nút chỉ nước tiếp theo sẽ cho biết các nước canh chính xác. Một số hình chữ L và đường thẳng lên thẳng chữ thập nhờ dạng ngược, còn hình chấm cần hai vòng.</p>" +
          '<p>Xem hình, chỉnh bằng mặt vàng, làm chuỗi, rồi xem lại. Hướng dẫn chọn dạng ngắn hơn và dừng ngay khi chữ thập xuất hiện — tối đa hai vòng.</p>',
        alg: "F R U R' U' F', hoặc chuỗi ngược F U R U' R' F' — kèm các nước canh mặt vàng. Hầu hết hình chỉ cần một vòng; hình chấm cần hai.",
        tips: [
          'Nếu làm chuỗi mà hình không đổi → hình đã ở sai vị trí cho dạng đó trước khi bạn bắt đầu. Xoay mặt vàng để canh lại, hoặc để nút chỉ nước tiếp theo chọn dạng và cách canh.',
          'Nếu không chắc đang thấy hình gì → hãy đếm số ô vàng trên các viên cạnh. Không có ô nào là chấm, hai ô cạnh nhau là chữ L, hai ô đối diện nhau là đường thẳng, bốn ô là chữ thập.',
          'Nếu mặt trắng bị tách rời → nước xoay mặt trước sai chiều. F là xoay theo chiều kim đồng hồ khi nhìn vào mặt trước, còn nước cuối F\' là ngược lại. Hãy hoàn tác và làm từng ký tự một.',
          'Nếu màu ở các cạnh bên của chữ thập bị lệch → đó là điều bình thường. Chưa có gì ở mặt bên cần quan tâm cho tới bước cuối.',
          'Nếu đã làm hai vòng mà vẫn chưa có chữ thập → hãy kiểm tra lại các nước đi. Mỗi dạng có sáu nước, bắt đầu và kết thúc bằng nước xoay mặt trước; hướng dẫn không bao giờ cần quá hai vòng.',
          'Nếu bạn nghiêng khối để xem các ô vàng → hãy đặt khối trở lại trước khi tiếp tục: trắng ở dưới, xanh lá ở trước, vàng ở trên. Các chuỗi chỉ có tác dụng từ góc nhìn này.',
          'Nếu hình có thay đổi nhưng không bao giờ thành chữ thập → hình đã không được canh trước một vòng nào đó. Hãy canh hình trước mỗi vòng, không chỉ trước vòng đầu.',
        ],
      },
      ollCorners: {
        title: 'Xoay các viên góc vàng lên',
        goal: 'Cả bốn ô vàng ở góc đều hướng lên, nên cả mặt vàng đồng một màu. Các viên góc có thể chưa đúng chỗ.',
        body:
          '<p>Chỉ nhìn bốn góc của mặt vàng và đếm xem có bao nhiêu ô vàng hướng lên: có thể là không, một hoặc hai; ba là không thể. Chưa cần các viên góc đúng chỗ.</p>' +
          "<p>Mỗi hình dạng có một chuỗi riêng, và hướng dẫn sẽ chọn đúng chuỗi giúp bạn. Hai chuỗi đầu là chuỗi bạn dùng nhiều nhất: <code>R U R' U R U2 R'</code> (một ô vàng hướng lên, về phía bạn) và <code>R U2 R' U' R U' R'</code> (một ô vàng hướng lên, quay ra xa bạn). Cả hai đều có bảy nước.</p>" +
          '<p>Đôi khi cần xoay hình dạng trước. Hướng dẫn sẽ hiển thị nước xoay đó, luôn là xoay mặt vàng mà thôi. Rồi làm chuỗi. Sau nước cuối cùng, cả bốn ô vàng đều hướng lên.</p>',
        alg: "Một ô hướng lên: R U R' U R U2 R' hoặc R U2 R' U' R U' R'. Hai ô hướng lên: R' F R B' R' F' R B hoặc R2 D' R U2 R' D R U2 R. Không ô nào hướng lên: R U2 R2 U' R2 U' R2 U2 R hoặc R U R' U R U' R' U R U2 R'. Mỗi chuỗi chỉ cần tối đa một nước canh mặt vàng.",
        tips: [
          'Nếu không phân biệt được hình dạng → hãy đếm các ô vàng hướng lên ở bốn góc. Hướng dẫn tự đọc khối Rubik, nên bạn chỉ cần làm theo các nước nó hiển thị.',
          'Nếu các viên góc đổi chỗ sau chuỗi → đó là điều bình thường. Bước này chỉ xoay các ô vàng lên. Việc đặt góc đúng chỗ là bước tiếp theo.',
          'Nếu không có ô vàng nào hướng lên → mặt vàng chưa được canh trước, hoặc chuỗi thuộc về hình dạng khác. Hãy hoàn tác rồi làm theo hướng dẫn từng nước một.',
          'Nếu chữ thập vàng hoặc mặt trắng bị hỏng → một nước xoay sai chiều. R là chiều kim đồng hồ khi nhìn vào mặt phải. Hãy hoàn tác và thử lại.',
          'Nếu cả bốn góc đã hướng lên nhưng các viên bị trộn chỗ → bước này đã xong. Hãy sang bước tiếp theo; mặt vàng giữ nguyên từ giờ trở đi.',
          'Nếu bạn nghiêng khối để nhìn mặt vàng → hãy đặt lại: trắng ở dưới, xanh lá ở trước, vàng ở trên. Các chuỗi chỉ đúng với tư thế đó.',
          'Nếu bạn không muốn học sáu chuỗi → chỉ cần học hai chuỗi đầu. Mọi hình dạng đều giải được bằng cách lặp lại chúng, và hướng dẫn vẫn chỉ từng nước.',
        ],
      },
      pllCorners: {
        title: 'Đặt các viên góc vàng đúng chỗ',
        goal: 'Mỗi viên góc vàng nằm giữa hai viên giữa tương ứng, và mặt vàng vẫn hoàn chỉnh.',
        body:
          '<p>Một viên góc đúng chỗ khi hai màu bên của nó khớp với hai viên giữa kề bên. Các ô vàng đã hướng lên và giữ nguyên như vậy trong bước này.</p>' +
          "<p>Xoay mặt vàng cho tới khi có ít nhất một viên góc đúng chỗ. Đưa viên đã đúng chỗ về góc trước-phải, rồi xoay ba viên còn lại bằng <code>R' F R' B2 R F' R' B2 R2</code>. Chuỗi ngược <code>R2 B2 R F R' B2 R F' R</code> xoay chúng theo chiều kia; hãy dùng chiều nào đưa chúng về đúng chỗ. Nếu chưa có viên góc nào đúng chỗ, hãy làm một vòng xoay rồi nhìn lại.</p>" +
          '<p>Sau mỗi vòng, chỉ xoay mặt vàng để đưa một viên đã đúng chỗ về lại góc trước-phải trước vòng tiếp theo. Tối đa hai vòng là đủ. Nút chỉ nước tiếp theo sẽ chọn các nước xoay mặt vàng và chiều xoay vòng cho bạn.</p>',
        alg: "R' F R' B2 R F' R' B2 R2 — giữ nguyên viên trước-phải và xoay ba viên còn lại. Chuỗi ngược: R2 B2 R F R' B2 R F' R. Tối đa hai vòng kèm các nước xoay mặt vàng.",
        tips: [
          'Nếu mọi viên góc đều nằm giữa các viên giữa đúng → bước này đã xong. Hãy nhìn hai màu bên của từng viên góc; ô vàng đã hướng lên sẵn.',
          'Nếu chưa có viên góc nào đúng chỗ → làm một vòng xoay ở bất kỳ vị trí nào rồi nhìn lại; sẽ có ít nhất một viên đúng chỗ. Canh viên đó về trước-phải rồi tiếp tục.',
          'Nếu chỉ có một viên góc đúng chỗ → đó là bình thường. Hãy kiểm tra viên đó nằm ở trước-phải trước mỗi vòng; nút chỉ nước tiếp theo sẽ chọn cách canh và chiều xoay phù hợp.',
          'Nếu bạn xoay cả khối để đưa viên góc về trước-phải → hãy xoay mặt vàng thay thế. Mặt trắng vẫn ở dưới và xanh lá vẫn ở phía trước.',
          'Nếu một ô vàng không còn hướng lên → một nước trong chuỗi xoay vòng đi sai chiều. Hãy hoàn tác về đầu bước này; chuỗi xoay vòng không bao giờ làm xoay viên góc.',
          'Nếu B2 thấy lạ → xoay mặt sau hai lần, theo chiều nào cũng được. B là mặt hướng ra xa bạn, và xoay đôi giống nhau ở cả hai chiều.',
          'Nếu các viên góc cứ di chuyển mãi mà không vào đúng chỗ → hãy kiểm tra viên góc ở trước-phải có thật sự đúng chỗ trước khi xoay vòng hay không. Nếu chưa đúng, chuỗi sẽ xoay nhầm ba viên khác.',
        ],
      },
      pllEdges: {
        title: 'Canh các viên cạnh vàng',
        goal: 'Khối Rubik đã giải xong: mỗi mặt chỉ còn một màu.',
        body:
          '<p>Ba viên cạnh vàng đang lệch, hoặc cả bốn. Xoay mặt vàng cho ít nhất một viên cạnh nằm giữa hai viên giữa trùng với hai màu của nó. Thường thì đã có sẵn một viên đúng.</p>' +
          "<p>Đặt viên đúng đó ở phía sau và xoay ba viên còn lại bằng <code>R U' R U R U R U' R' U' R2</code>. Chuỗi ngược <code>R2 U R U R' U' R' U' R' U R'</code> xoay chúng theo chiều kia. Kiểm tra khối: nếu chưa xong, hãy canh lại một viên đúng ở phía sau và dùng dạng phù hợp — tối đa hai vòng.</p>" +
          '<p>Nếu cả bốn viên đều sai, hãy làm một vòng ở bất kỳ vị trí rồi nhìn lại; thường sẽ có một viên đúng. Khi đó đặt viên đúng ở phía sau và tiếp tục. Hướng dẫn cũng xoay mặt vàng ở cuối để canh lại các viên góc.</p>' +
          "<p>Một hình dạng có lối tắt. Khi hai cặp viên cạnh đối diện cần đổi chỗ cho nhau, hướng dẫn dùng <code>R2 U2 R U2 R2 U2 R2 U2 R U2 R2</code> một lần, sau khi xoay mặt vàng để canh các cặp thẳng hàng.</p>",
        alg: "R U' R U R U R U' R' U' R2 — giữ viên cạnh phía sau và di chuyển ba viên còn lại. Chuỗi ngược: R2 U R U R' U' R' U' R' U R'. Đổi hai cặp đối diện bằng R2 U2 R U2 R2 U2 R2 U2 R U2 R2. Kèm các nước xoay mặt vàng, tối đa hai vòng.",
        tips: [
          'Nếu làm chuỗi mà khối chưa xong → vẫn còn một viên cạnh sai chỗ. Xoay mặt vàng để tìm viên đúng, đặt nó ở phía sau, và dùng dạng xoay ba viên còn lại theo đúng chiều.',
          'Nếu không tìm thấy viên nào đúng → làm một vòng ở bất kỳ vị trí, rồi nhìn lại. Thường sẽ có một viên đúng.',
          'Nếu bạn đặt viên đúng ở phía trước hoặc mặt bên → chuỗi sẽ di chuyển nhầm ba viên khác. Viên đúng phải nằm ở phía sau.',
          'Nếu mặt trắng bị tách rời → nước xoay mặt phải sai chiều, hoặc bạn quên R2 ở cuối (hay R2 ở đầu của dạng ngược). Hãy hoàn tác và đếm: tổng cộng mười một nước, một đầu là nửa vòng.',
          'Nếu khối đã giải xong chỉ trừ mặt vàng bị xoay lệch → chỉ cần xoay mặt vàng cho thẳng lại. Bạn đã làm được rồi.',
          'Nếu bạn xoay khối để đưa viên cạnh về phía sau → hãy xoay mặt vàng thay thế. Mặt trắng vẫn ở dưới và xanh lá vẫn ở trước.',
          'Nếu hướng dẫn hiển thị một chuỗi toàn nước xoay đôi → đó là lối tắt cho hai cặp đối diện. Chỉ có hai nước R xoay một lần; các nước còn lại đều là xoay đôi nên chiều nào cũng được.',
          'Nếu hai vòng vẫn chưa giải xong → kiểm tra viên cạnh ở phía sau có khớp cả hai viên giữa trước mỗi vòng hay không. Một viên "gần đúng" chỉ trông đúng từ một mặt.',
        ],
      },
    },
  },
  history: {
    title: 'Vì sao khối Rubik ra đời',
    intro: 'Nó không sinh ra để làm một trò chơi đố vui.',
    timeline: [
      {
        year: '1974',
        title: 'Một mô hình dạy học',
        text: 'Ernő Rubik, một kiến trúc sư kiêm giáo viên ở Budapest, muốn có một mô hình đơn giản để cho sinh viên thấy các vật thể sắp xếp với nhau trong không gian ba chiều như thế nào. Ông làm một khối gỗ nhỏ xoay được mọi mặt, rồi phát hiện mình không thể trả nó về trạng thái ban đầu. Ông mất khoảng một tháng để giải nó lần đầu tiên. Ông gọi nó là "Bűvös kocka", nghĩa là "Khối Ma thuật".',
      },
      {
        year: '1975',
        title: 'Được cấp bằng sáng chế ở Hungary',
        text: 'Ngày 30 tháng 1 năm 1975, Rubik nộp đơn đăng ký sáng chế ở Hungary. Bằng sáng chế được cấp năm 1977, và đến lúc đó ông đã cải tiến cơ chế để khối xoay mượt mà mà không bị tách rời.',
      },
      {
        year: '1977',
        title: 'Lần đầu bán ở Hungary',
        text: 'Những khối đầu tiên đến các cửa hàng đồ chơi ở Hungary vào cuối năm 1977, mỗi khối kèm một cuốn sách hướng dẫn nhỏ. Không ai quảng cáo cho nó. Mọi người trao nó cho bạn bè, và nó đi từ tay người này sang tay người khác cho tới khi cửa hàng hết hàng.',
      },
      {
        year: '1980',
        title: 'Cơn sốt toàn cầu',
        text: "Công ty Mỹ Ideal Toy Corp mua quyền và ra mắt khối trên toàn thế giới vào năm 1980 với cái tên mới: Rubik's Cube. Nó bán nhanh hơn cả tốc độ sản xuất, và các bản nhái lấp đầy chỗ trống. Khoảng 100 triệu khối, chính hãng và nhái, đã được bán ra tới năm 1982.",
      },
      {
        year: '1982',
        title: 'Giải vô địch thế giới đầu tiên',
        text: 'Budapest tổ chức giải vô địch thế giới đầu tiên vào tháng 6 năm 1982. Minh Thai, 16 tuổi, đến từ Los Angeles, đã thắng với thời gian 22,95 giây. Đến lúc đó cơn sốt đã hạ nhiệt, và trong một thời gian khối Rubik gần như biến mất khỏi các cửa hàng.',
      },
      {
        year: '2004',
        title: 'Speedcubing trưởng thành',
        text: 'Internet kết nối những người chơi khối Rubik trở lại. Hiệp hội Khối Rubik Thế giới (World Cube Association) được thành lập năm 2004 và vẫn là nơi đặt ra luật thi đấu, lưu giữ kỷ lục. Mỗi năm lại có trò chơi mới, khối Rubik mượt hơn và phương pháp nhanh hơn.',
      },
      {
        year: '2010',
        title: "Con số của Chúa",
        text: 'Năm 2010, một nhóm nhỏ các nhà toán học chứng minh rằng mọi trạng thái đều có thể giải trong tối đa 20 nước đi. Con số đó được người ta thắc mắc suốt hàng chục năm và được đặt biệt danh là "con số của Chúa" (God\'s number).',
      },
      {
        year: 'Hiện nay',
        title: 'Vẫn đang xoay',
        text: 'Đến năm 2024, đã có hơn 500 triệu khối Rubik được bán ra. Những người giải nhanh nhất thế giới hiện hoàn thành trong khoảng ba giây, và kỷ lục mới được lập mỗi năm.',
      },
    ],
    legacy: {
      title: 'Nó đã trở thành gì',
      text: 'Khối Rubik ngày nay vừa là một môn thể thao, vừa là sở thích và công cụ giảng dạy. Người chơi speedcubing thi đấu trên khối 3×3 và hơn một chục trò chơi khác, từ 2×2 tới 7×7. Phần lớn người chơi không bao giờ dự giải: họ gặp nhau ở các câu lạc bộ trường học và nhóm trực tuyến, chia sẻ công thức và giúp người mới qua lần giải đầu tiên, cũng chính là mục đích của hướng dẫn này.',
    },
  },
  glossary: {
    title: 'Bảng chú giải',
    intro: 'Những từ bạn sẽ nghe từ các cuber khác.',
    items: [
      { term: 'Công thức (Algorithm)', text: 'Một chuỗi nước đi cố định, di chuyển những viên nhất định và để yên phần còn lại. Người chơi hay gọi tắt là "alg".' },
      { term: 'Xáo trộn (Scramble)', text: 'Một chuỗi nước đi ngẫu nhiên làm xáo khối Rubik. Trong giải đấu, mọi người ở cùng một vòng đều nhận cùng một chuỗi xáo trộn.' },
      { term: 'Ký hiệu (Notation)', text: "Các chữ cái dùng để ghi lại nước đi: R, L, U, D, F và B, kèm dấu ' và số 2 cho các biến thể." },
      { term: 'Tầng (Layer)', text: 'Một lớp của khối Rubik: trên, giữa hoặc dưới. Phương pháp cho người mới giải từng tầng một.' },
      { term: 'Mặt (Face)', text: 'Một trong sáu mặt phẳng của khối, gọi theo màu viên giữa: mặt trắng, mặt xanh lá, v.v.' },
      { term: 'Viên giữa (Centre)', text: 'Một ô màu duy nhất ở giữa một mặt. Các nước xoay mặt không bao giờ làm các viên giữa đổi chỗ, nên chúng quyết định nơi mỗi viên khác phải nằm.' },
      { term: 'Viên cạnh (Edge)', text: 'Viên có hai ô màu. Có tất cả 12 viên, và bốn viên nằm quanh mỗi viên giữa.' },
      { term: 'Viên góc (Corner)', text: 'Viên có ba ô màu. Có tất cả tám viên, mỗi góc khối một viên.' },
      { term: 'F2L', text: 'Hai tầng đầu (First Two Layers). Phương pháp nhanh hơn, giải cùng lúc một viên góc và một viên cạnh của tầng giữa.' },
      { term: 'OLL', text: 'Định hướng tầng cuối (Orientation of the Last Layer): xoay các viên của tầng cuối cho mặt đó lên cùng một màu.' },
      { term: 'PLL', text: 'Hoán vị tầng cuối (Permutation of the Last Layer): đưa các viên của tầng cuối về đúng chỗ.' },
      { term: 'Trigger', text: "Một chuỗi ngắn, thường là bốn nước, xuất hiện đi xuất hiện lại trong nhiều công thức. R U R' U' là trigger phổ biến nhất." },
      { term: 'Sune', text: "Một công thức cho tầng cuối rất nổi tiếng: R U R' U R U2 R'. Nhiều phương pháp nhanh được xây dựng trên nó." },
      { term: "Con số của Chúa (God's number)", text: 'Số nước đi lớn nhất cần thiết để giải bất kỳ trạng thái nào. Với khối 3×3, con số đó là 20.' },
      { term: 'PB (kỷ lục cá nhân)', text: 'Lần giải nhanh nhất của bạn. Ngay cả nhà vô địch thế giới cũng luôn theo dõi PB và chạy đuổi với một PB mới.' },
      { term: 'Nhìn trước (Look-ahead)', text: 'Chuẩn bị các nước tiếp theo trong khi tay vẫn đang xoay. Nó quan trọng hơn cả việc xoay nhanh.' },
      { term: 'WCA', text: 'Hiệp hội Khối Rubik Thế giới (World Cube Association), thành lập năm 2004. WCA đặt luật và lưu giữ kỷ lục của các giải đấu chính thức.' },
      { term: 'Finger trick', text: 'Cách xoay một mặt chỉ bằng một ngón tay thay vì cả bàn tay. Nó giúp công thức nhanh và mượt hơn.' },
    ],
  },
  footer: {
    tagline: 'Học giải khối Rubik, mỗi lần một nước đi.',
    credit: 'Dành cho cộng đồng người chơi khối Rubik.',
    source: 'Mã nguồn trên GitHub',
  },
};
